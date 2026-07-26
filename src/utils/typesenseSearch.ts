interface SearchOptions {
  query?: string;
  page?: number;
  perPage?: number;
  userUnits?: string[]; // ✅ یونیت‌های کاربر
}

interface SearchResult {
  document: {
    id: string;
    title: string;
    content: string;
    url: string;
    unit?: string;
    hierarchy: {
      lvl0?: string;
      lvl1?: string;
      lvl2?: string;
      lvl3?: string;
      lvl4?: string;
      lvl5?: string;
      lvl6?: string;
    };
    type: string;
    anchor: string;
  };
  highlight?: {
    [key: string]: {
      snippet?: string;
      value?: string;
      matched_tokens?: string[];
    };
  };
}

interface TypesenseResponse {
  results: Array<{
    hits?: SearchResult[];
    grouped_hits?: Array<{
      hits: SearchResult[];
      group_key: string[];
      found: number;
    }>;
    found: number;
    found_docs: number;
    search_time_ms: number;
  }>;
}

/**
 * گرفتن API Key
 */
function getApiKey(): string | null {
  if (typeof window !== 'undefined' && (window as any).__TYPESENSE_API_KEY__) {
    return (window as any).__TYPESENSE_API_KEY__;
  }

  const metaTag = document.querySelector('meta[name="typesense-api-key"]');
  if (metaTag) {
    return metaTag.getAttribute('content');
  }

  const savedKey = localStorage.getItem('typesense_api_key');
  if (savedKey) {
    return savedKey;
  }

  return null;
}

/**
 * ایجاد فیلتر یونیت برای Typesense
 * @param units آرایه یونیت‌ها: ['unit-1', 'unit-2']
 * @returns فیلتر به فرمت Typesense یا خالی اگر units خالی باشد
 */
function buildUnitFilter(units?: string[]): string {
  if (!units || units.length === 0) {
    console.log('📌 No units provided - filter will be skipped');
    return '';
  }

  // ✅ فرمت: unit:=['unit-1','unit-2']
  const unitList = units.map((u) => `'${u}'`).join(',');
  const filter = `unit:=[${unitList}]`;
  console.log('📌 Unit filter:', filter);
  return filter;
}

/**
 * سرچ در اسناد (با فیلتر یونیت‌های کاربر)
 */
export async function searchDocs(
  options: SearchOptions = {}
): Promise<SearchResult[]> {
  const { query = '*', page = 1, perPage = 6, userUnits } = options;

  console.log('=== 🔍 SEARCH START ===');
  console.log('Query:', query);
  console.log('Page:', page);
  console.log('User Units:', userUnits || 'None');

  const apiKey = getApiKey();

  if (!apiKey) {
    console.error('❌ FATAL: Typesense API key is not found!');
    return [];
  }

  console.log('✅ API Key found:', apiKey.substring(0, 15) + '...');

  const clusterId = 'ec6r1bqnx7l42vjhp';
  const clusterHost = `${clusterId}-1.a1.typesense.net`;
  const url = `https://${clusterHost}/multi_search`;

  console.log('🔗 URL:', url);

  // ✅ فیلتر پایه
  let filterBy = 'language:=en && docusaurus_tag:=[default,docs-default-current]';

  // ✅ اضافه کردن فیلتر یونیت اگر موجود باشد
  const unitFilter = buildUnitFilter(userUnits);
  if (unitFilter) {
    filterBy += ` && ${unitFilter}`;
  }

  console.log('🔎 Final Filter:', filterBy);

  const requestBody = {
    searches: [
      {
        collection: 'docs',
        q: query,
        query_by: 'hierarchy.lvl0,content',
        filter_by: filterBy,
        group_by: 'url',
        group_limit: 3,
        highlight_full_fields:
          'hierarchy.lvl0,hierarchy.lvl1,hierarchy.lvl2,hierarchy.lvl3,hierarchy.lvl4,hierarchy.lvl5,hierarchy.lvl6,content',
        include_fields:
          'hierarchy.lvl0,hierarchy.lvl1,hierarchy.lvl2,hierarchy.lvl3,hierarchy.lvl4,hierarchy.lvl5,hierarchy.lvl6,content,anchor,url,type,id,unit',
        highlight_affix_num_tokens: 4,
        snippet_threshold: 8,
        sort_by: 'item_priority:desc',
        per_page: perPage,
        page: page,
      },
    ],
  };

  console.log('📦 Request Body:', requestBody);

  try {
    console.log('📤 Sending request to Typesense...');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'X-TYPESENSE-API-KEY': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    console.log('📥 Response Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Typesense Error:', errorText);
      throw new Error(`Search failed: ${response.statusText}`);
    }

    const data: TypesenseResponse = await response.json();

    console.log('✅ Success!');
    console.log('📊 Found:', data.results[0]?.found || 0);

    if (data.results && data.results[0]) {
      let allHits: SearchResult[] = [];

      if (data.results[0].grouped_hits) {
        console.log('📦 grouped_hits:', data.results[0].grouped_hits.length);
        data.results[0].grouped_hits.forEach((group) => {
          allHits = allHits.concat(group.hits || []);
        });
      } else if (data.results[0].hits) {
        console.log('📦 hits:', data.results[0].hits.length);
        allHits = data.results[0].hits;
      }

      console.log('📋 Returned:', allHits.length);
      console.log('Results:', allHits);
      console.log('=== 🔍 SEARCH END (SUCCESS) ===\n');

      return allHits;
    }

    console.log('=== 🔍 SEARCH END (NO RESULTS) ===\n');
    return [];
  } catch (error) {
    console.error('❌ SEARCH ERROR:', error);
    if (error instanceof Error) {
      console.error('📝 Error message:', error.message);
    }
    console.log('=== 🔍 SEARCH END (ERROR) ===\n');
    return [];
  }
}