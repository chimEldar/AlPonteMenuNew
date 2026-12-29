/*
 * Approximate nutrition lookup for the Al'Ponte menu.
 *
 * USDA FoodData Central values are normalized to 100 g. The admin must review
 * the matched food and confirm the values before they are saved to the menu.
 * No nutrition value is written to Firebase by this module.
 */
(function (root) {
  'use strict';

  var API_ROOT = 'https://api.nal.usda.gov/fdc/v1';
  var SOURCE_NAME = 'USDA FoodData Central';
  var SOURCE_HOME = 'https://fdc.nal.usda.gov/';
  var DEFAULT_API_KEY = 'DEMO_KEY';
  var MACRO_FIELDS = ['calories', 'protein', 'fat', 'carbs'];

  function asNumber(value) {
    if (typeof value === 'number' && isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() !== '') {
      var parsed = Number(value.replace(',', '.'));
      if (isFinite(parsed)) return parsed;
    }
    return null;
  }

  function round(value, digits) {
    var factor = Math.pow(10, digits == null ? 1 : digits);
    return Math.round((value + (Number.EPSILON || 0)) * factor) / factor;
  }

  function normalizeName(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\s"'«»—–\-_/(),.;:!?]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function validNutrition(nutrition) {
    if (!nutrition || typeof nutrition !== 'object') return false;
    return MACRO_FIELDS.every(function (field) {
      var value = asNumber(nutrition[field]);
      return value !== null && value >= 0;
    });
  }

  function isFoodCategory(categoryName) {
    return /десерт|к пиву|закуск|снек|гарнир|горяч|салат|суп|фаст|завтрак|пицц|бургер|паста|main|dessert|snack|food/i.test(String(categoryName || ''));
  }

  function isDrinkItem(item, categoryName, isFoodTab) {
    // The food tab contains dishes, including ready-made sets. Bar categories
    // are drinks except for desserts and snacks served with beer.
    if (isFoodTab) return false;
    var category = String(categoryName || '');
    if (/десерт|к пиву|закуск|снек|dessert|snack/i.test(category)) return false;
    var itemName = String((item && (item.ru || item.name || item.en)) || '');
    if (/пицц|бургер|салат|суп|паста|котлет|стейк|бешбармак|лагман|десерт|пирожн|морожен|пахлав|браун|тирамису|чебурек|наггетс|круассан|кутаб|чипсы|фисташ|чечил|гарлик|курт|гуакамол|закуск/i.test(itemName)) return false;
    return true;
  }

  function nutrientNumber(entry) {
    return String(entry.nutrientNumber || entry.number ||
      (entry.nutrient && (entry.nutrient.id || entry.nutrient.number)) || '');
  }

  function nutrientAmount(entry) {
    if (entry.value != null) return asNumber(entry.value);
    if (entry.amount != null) return asNumber(entry.amount);
    return null;
  }

  function nutrientUnit(entry) {
    return String(entry.unitName || (entry.nutrient && entry.nutrient.unitName) || '').toLowerCase();
  }

  function extractMacros(food) {
    var result = {};
    (food && food.foodNutrients || []).forEach(function (entry) {
      var number = nutrientNumber(entry);
      var amount = nutrientAmount(entry);
      if (amount == null) return;
      var unit = nutrientUnit(entry);
      var field = null;
      if (number === '203') field = 'protein';
      else if (number === '204') field = 'fat';
      else if (number === '205') field = 'carbs';
      else if (number === '208' || number === '1008') field = 'calories';
      if (!field) return;
      // Energy can be returned in kJ instead of kcal.
      if (field === 'calories' && (unit === 'kj' || unit === 'kjoules')) amount = amount / 4.184;
      result[field] = amount;
    });
    return result;
  }

  function sourceUrl(fdcId) {
    return fdcId ? SOURCE_HOME + 'fdc-app.html#/food-details/' + encodeURIComponent(fdcId) + '/nutrients' : SOURCE_HOME;
  }

  /*
   * Foundation, SR Legacy and FNDDS records are expressed per 100 g.
   * Branded records are expressed per serving; only gram serving sizes can
   * be converted safely. Other branded units are rejected rather than guessed.
   */
  function normalizeFood(food) {
    if (!food) return null;
    var macros = extractMacros(food);
    if (!MACRO_FIELDS.every(function (field) { return asNumber(macros[field]) !== null; })) return null;

    if (String(food.dataType || '').toLowerCase() === 'branded') {
      var serving = asNumber(food.servingSize);
      var servingUnit = String(food.servingSizeUnit || '').toLowerCase();
      if (!serving || serving <= 0 || servingUnit !== 'g') return null;
      var factor = 100 / serving;
      MACRO_FIELDS.forEach(function (field) { macros[field] = macros[field] * factor; });
    }

    var nutrition = {
      calories: round(macros.calories, 0),
      protein: round(macros.protein, 1),
      fat: round(macros.fat, 1),
      carbs: round(macros.carbs, 1),
      basis: '100g',
      servingGrams: 100,
      source: SOURCE_NAME,
      sourceUrl: sourceUrl(food.fdcId),
      fdcId: food.fdcId || null,
      matchedDescription: food.description || '',
      updatedAt: new Date().toISOString()
    };
    return validNutrition(nutrition) ? nutrition : null;
  }

  function getApiKey(options) {
    options = options || {};
    if (options.apiKey) return options.apiKey;
    if (root.ALPONTE_USDA_API_KEY) return root.ALPONTE_USDA_API_KEY;
    try {
      var stored = root.localStorage && root.localStorage.getItem('ap_usda_api_key');
      if (stored) return stored;
    } catch (e) {}
    return DEFAULT_API_KEY;
  }

  function requestJson(url, fetchImpl) {
    return fetchImpl(url).then(function (response) {
      if (!response) throw new Error('Empty response from USDA');
      if (response.ok === false) {
        var error = new Error('USDA HTTP ' + response.status);
        error.status = response.status;
        throw error;
      }
      return response.json();
    });
  }

  function endpoint(path, params) {
    var query = Object.keys(params).map(function (key) {
      return encodeURIComponent(key) + '=' + encodeURIComponent(params[key]);
    }).join('&');
    return API_ROOT + path + (query ? '?' + query : '');
  }

  function addQuery(queries, query) {
    query = String(query || '').replace(/\s+/g, ' ').trim();
    if (query && queries.indexOf(query) === -1) queries.push(query);
  }

  function searchQueries(name, englishName) {
    var queries = [];
    addQuery(queries, englishName);
    addQuery(queries, name);

    // USDA is primarily English. Build a separate keyword query instead of
    // replacing fragments of a Russian name (which can leave mixed gibberish).
    var source = String(name || '').toLowerCase();
    var terms = [];
    function has(pattern) { return pattern.test(source); }
    function term(pattern, value) { if (has(pattern) && terms.indexOf(value) === -1) terms.push(value); }
    term(/цезарь/, 'caesar');
    term(/греческ/, 'greek');
    term(/салат/, 'salad');
    term(/куриц|цыпленк|тауık|тоvuq/, 'chicken');
    term(/говядин|сиыр/, 'beef');
    term(/лосос/, 'salmon');
    term(/кревет|асшая/, 'shrimp');
    term(/пицц/, 'pizza');
    term(/бургер/, 'burger');
    term(/паст/, 'pasta');
    term(/омлет/, 'omelette');
    term(/яичниц|глазунь/, 'fried eggs');
    term(/сырник/, 'syrniki');
    term(/блин|құймақ/, 'pancakes');
    term(/творог|сүзбе/, 'cottage cheese');
    term(/каша|ботқа/, 'porridge');
    term(/гречк/, 'buckwheat');
    term(/рис/, 'rice');
    term(/борщ/, 'borscht');
    term(/пельмен|тушпара/, 'pelmeni');
    term(/рамен/, 'ramen');
    term(/том ям/, 'tom yum');
    term(/солянк/, 'solyanka');
    term(/окрошк/, 'okroshka');
    term(/лапш/, 'noodles');
    term(/бешбармак|бесбармақ/, 'beshbarmak');
    term(/лагман/, 'lagman');
    term(/кебаб/, 'kebab');
    term(/картофель|картоп/, 'potato');
    term(/овощ|көкөніс/, 'vegetables');
    term(/сыр/, 'cheese');
    term(/сметан/, 'sour cream');
    term(/морепродукт|теңіз/, 'seafood');
    term(/гриб|саңырауқұлақ/, 'mushroom');
    var caesarIndex = terms.indexOf('caesar');
    if (caesarIndex !== -1 && terms.indexOf('salad') === -1) terms.splice(caesarIndex + 1, 0, 'salad');
    if (terms.length) addQuery(queries, terms.join(' '));

    // A shorter query without portion notes often matches better in USDA.
    addQuery(queries, String(name || '').replace(/\([^)]*\)/g, '').replace(/\d+(?:[.,]\d+)?\s*(?:г|мл|шт\.?|pcs?)/gi, '').trim());
    return queries;
  }

  function lookup(name, englishName, options) {
    options = options || {};
    var fetchImpl = options.fetch || root.fetch;
    if (typeof fetchImpl !== 'function') return Promise.reject(new Error('Fetch is not available'));
    var apiKey = getApiKey(options);
    var queries = searchQueries(name, englishName);
    if (options.maxQueries) queries = queries.slice(0, options.maxQueries);
    if (!queries.length) return Promise.reject(new Error('Enter a dish name first'));
    var cacheKey = 'ap_nutrition_lookup_' + normalizeName(englishName || name);
    if (options.cache !== false) {
      try {
        var cached = JSON.parse(root.localStorage && root.localStorage.getItem(cacheKey) || 'null');
        if (cached && cached.ts && Date.now() - cached.ts < 30 * 24 * 60 * 60 * 1000 && validNutrition(cached.nutrition)) {
          return Promise.resolve({ nutrition: cached.nutrition, food: cached.food || null, cached: true });
        }
      } catch (e) {}
    }

    function search(query, analyticalOnly) {
      var params = { api_key: apiKey, query: query, pageSize: options.pageSize || 5 };
      if (analyticalOnly) params.dataType = 'Foundation,SR Legacy,Survey (FNDDS)';
      return requestJson(endpoint('/foods/search', params), fetchImpl).then(function (data) {
        return (data && data.foods || []).slice(0, options.pageSize || 5);
      });
    }

    function tryFoods(foods, index) {
      if (!foods || index >= foods.length) return Promise.resolve(null);
      var food = foods[index];
      var direct = normalizeFood(food);
      if (direct) return Promise.resolve({ food: food, nutrition: direct });
      if (!food.fdcId) return tryFoods(foods, index + 1);
      var detailParams = {
        api_key: apiKey,
        format: 'abridged',
        nutrients: '208,203,204,205'
      };
      return requestJson(endpoint('/food/' + encodeURIComponent(food.fdcId), detailParams), fetchImpl)
        .then(function (details) {
          var normalized = normalizeFood(details);
          if (normalized) return { food: details, nutrition: normalized };
          return tryFoods(foods, index + 1);
        })
        .catch(function (error) {
          // A rate-limit or authorization error should not trigger more calls.
          if (error && (error.status === 429 || error.status === 403)) throw error;
          return tryFoods(foods, index + 1);
        });
    }

    function tryQuery(index) {
      if (index >= queries.length) return Promise.resolve(null);
      var query = queries[index];
      function broadSearch() {
        return search(query, false).then(function (foods) { return tryFoods(foods, 0); });
      }
      return search(query, true).then(function (foods) {
        if (!foods || !foods.length) return broadSearch();
        return tryFoods(foods, 0).then(function (result) { return result || broadSearch(); });
      }).then(function (result) {
        return result || tryQuery(index + 1);
      }).catch(function (error) {
        if (error && (error.status === 429 || error.status === 403)) throw error;
        return tryQuery(index + 1);
      });
    }

    return tryQuery(0).then(function (result) {
      if (result && result.nutrition && options.cache !== false) {
        try {
          root.localStorage.setItem(cacheKey, JSON.stringify({
            ts: Date.now(),
            nutrition: result.nutrition,
            food: result.food ? { fdcId: result.food.fdcId, description: result.food.description } : null
          }));
        } catch (e) {}
      }
      return result;
    });
  }

  var api = {
    API_ROOT: API_ROOT,
    SOURCE_NAME: SOURCE_NAME,
    SOURCE_HOME: SOURCE_HOME,
    MACRO_FIELDS: MACRO_FIELDS,
    asNumber: asNumber,
    round: round,
    normalizeName: normalizeName,
    validNutrition: validNutrition,
    isDrinkItem: isDrinkItem,
    isFoodCategory: isFoodCategory,
    extractMacros: extractMacros,
    normalizeFood: normalizeFood,
    searchQueries: searchQueries,
    lookup: lookup
  };

  root.Nutrition = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
