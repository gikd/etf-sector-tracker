/* 종목 검색 — 한글 이름 · 티커 · 영어 이름 · 줄임말 · 초성 · 섹터명.
   별칭에 없는 종목도 이름·티커·초성·섹터로는 찾힌다(명단이 바뀌어도 동작). */
const SEARCH_ALIAS = {
  "AAPL":"apple","GOOGL":"google alphabet","MSFT":"microsoft 마소 엠에스","NVDA":"nvidia 엔비","AMZN":"amazon","SPCX":"spacex 스페이스엑스",
  "AVGO":"broadcom","META":"facebook instagram 인스타그램","TSM":"taiwan semiconductor 대만반도체 티에스엠씨","2222.SR":"saudi aramco","TSLA":"tesla",
  "BRK-B":"berkshire hathaway 버크셔 해서웨이 brk.b","LLY":"eli lilly 릴리","WMT":"walmart","005930.KS":"samsung electronics 삼전","MU":"micron",
  "V":"visa","JPM":"jpmorgan jp morgan 제이피모건","AMD":"advanced micro devices 암드","XOM":"exxon mobil","JNJ":"johnson & johnson 존슨앤존슨 존슨앤드존슨",
  "000660.KS":"sk hynix 하닉 에스케이하이닉스","MA":"mastercard","CSCO":"cisco","ASML":"에이에스엠엘","ABBV":"abbvie","PLTR":"palantir","COST":"costco",
  "TCEHY":"tencent","PANW":"palo alto networks","CVX":"chevron","PG":"procter gamble 피앤지","KO":"coca cola coca-cola","RHHBY":"roche","ORCL":"oracle",
  "GE":"ge aerospace","1398.HK":"공상은행","0939.HK":"china construction bank ccb","MRK":"merck","HD":"home depot","BAC":"bank of america boa",
  "UNH":"unitedhealth","INTC":"intel","NVS":"novartis","PM":"philip morris","RTX":"raytheon 레이시온","AZN":"astrazeneca","SHEL":"shell","TMO":"thermo fisher",
  "CAT":"caterpillar","NFLX":"netflix","IBM":"아이비엠","TXN":"texas instruments ti","CRWD":"crowdstrike","MS":"morgan stanley 모간스탠리","NSRGY":"nestle",
  "OR.PA":"loreal l'oreal","TM":"toyota 토요타","AMGN":"amgen","RY":"royal bank of canada rbc","WFC":"wells fargo","GS":"goldman sachs","AMAT":"applied materials 어플라이드머티리얼즈",
  "LIN":"linde","DIS":"disney","SHOP":"shopify","0857.HK":"petrochina","LRCX":"lam research","0941.HK":"china mobile","SIE.DE":"siemens","MUFG":"mitsubishi ufj",
  "VZ":"verizon","BABA":"alibaba","AXP":"american express amex 아멕스","GILD":"gilead","MCD":"mcdonald's mcdonalds","ITX.MC":"inditex zara","ARM":"암 에이알엠",
  "MC.PA":"louis vuitton 루이비통 엘브이엠에이치","WELL":"welltower","APH":"amphenol","PEP":"pepsico pepsi 펩시","ALV.DE":"allianz","ABT":"abbott","C":"citigroup citi",
  "TTE":"totalenergies","TMUS":"t-mobile tmobile 티모바일","RELIANCE.NS":"reliance","TD":"td bank toronto dominion","AIR.PA":"airbus","QCOM":"qualcomm","BLK":"blackrock",
  "NEE":"nextera","CBA.AX":"commonwealth bank","NVO":"novo nordisk 노보","ADI":"analog devices","DE":"deere 존디어","UNP":"union pacific","2454.TW":"mediatek",
  "IBE.MC":"iberdrola","DHR":"danaher","APP":"applovin","SCHW":"charles schwab","SAN":"santander","T":"att 에이티앤티","6501.T":"hitachi","COP":"conocophillips",
  "SONY":"sony","9984.T":"softbank","PFE":"pfizer","ISRG":"intuitive surgical 다빈치","DTE.DE":"deutsche telekom","BUD":"anheuser busch ab inbev","SU.PA":"schneider electric",
  "SAF.PA":"safran","9983.T":"fast retailing uniqlo 유니클로","HDB":"hdfc bank","MRVL":"marvell","LMT":"lockheed martin","BX":"blackstone","NET":"cloudflare","UL":"unilever",
  "8316.T":"sumitomo mitsui","CB":"chubb","SPGI":"s&p global 에스앤피글로벌","RMS.PA":"hermes","IBN":"icici bank","ACN":"accenture","VRTX":"vertex","PGR":"progressive",
  "0883.HK":"중국해양석유","ETN":"eaton","SNY":"sanofi","PLD":"prologis","MO":"altria","BA":"boeing","PDD":"pinduoduo temu 테무","SPOT":"spotify","RIO":"rio tinto",
  "BTI":"british american tobacco","MCK":"mckesson","UBER":"uber","CRM":"salesforce","LOW":"lowe's lowes","ENR.DE":"siemens energy","SBUX":"starbucks 스벅","PH":"parker hannifin",
  "2318.HK":"ping an","6857.T":"advantest","MDT":"medtronic","BMY":"bristol myers squibb bms","CME":"시카고상품거래소","8058.T":"mitsubishi corp","CFR.SW":"richemont 까르띠에",
  "BKNG":"booking","SYK":"stryker","NEM":"newmont","8411.T":"mizuho","BNP.PA":"bnp paribas","8035.T":"tokyo electron tel","ABNB":"airbnb","ENB":"enbridge","SO":"southern company",
  "REGN":"regeneron","HCA":"hca healthcare","ENEL.MI":"enel","SNOW":"snowflake","CS.PA":"악사","EQIX":"equinix","COF":"capital one","GD":"general dynamics","CVS":"cvs health",
  "VLO":"valero","ICE":"intercontinental exchange","MRNA":"moderna","DUK":"duke energy","MPC":"marathon petroleum","GSK":"글락소스미스클라인","CEG":"constellation energy",
  "PSX":"phillips 66","CMCSA":"comcast","MMM":"쓰리엠","TCS.NS":"tata consultancy","1299.HK":"aia","WM":"waste management","BN":"brookfield","AMT":"american tower",
  "CNQ":"canadian natural","WMB":"williams","EQNR":"equinor","EMR":"emerson","MNST":"monster","TT":"trane technologies","ECL":"ecolab","JCI":"johnson controls","SPG":"simon property",
  "SHW":"sherwin williams","MCO":"moody's moodys","ELV":"elevance","USB":"us bancorp","NOW":"servicenow","8031.T":"mitsui","NOC":"northrop grumman","EPD":"enterprise products",
  "ADBE":"adobe","SNPS":"synopsys","MDLZ":"mondelez","MUV2.DE":"munich re","ITW":"illinois tool works","MELI":"mercadolibre","DASH":"doordash","GM":"general motors 제너럴모터스 지엠",
  "CDNS":"cadence","CL":"colgate","AMX":"america movil","KMI":"kinder morgan","RSG":"republic services","INTU":"intuit","NSC":"norfolk southern","ENI.MI":"eni","HON":"honeywell",
  "CNI":"canadian national","FCX":"freeport mcmoran","FDX":"fedex","RACE":"ferrari","NTES":"netease","ORLY":"o'reilly oreilly","TGT":"target","DDOG":"datadog","TDG":"transdigm",
  "7011.T":"mitsubishi heavy","CI":"cigna","SLB":"schlumberger","TAK":"takeda","AEP":"american electric power","APO":"apollo","IFX.DE":"infineon","BSX":"boston scientific",
  "7974.T":"nintendo","DLR":"digital realty","1211.HK":"비야디","APD":"air products","NDAQ":"nasdaq","KMB":"kimberly clark","TEL":"te connectivity","CMI":"cummins",
  "005380.KS":"hyundai motor 현차 현대자동차","NUE":"nucor","PSA":"public storage","EW":"edwards lifesciences","D":"dominion","BAYN.DE":"bayer","373220.KS":"lg energy solution 엘지에너지솔루션 엔솔 lg엔솔 엘지엔솔",
  "MET":"metlife","BDX":"becton dickinson","O":"realty income","3690.HK":"meituan","DEO":"diageo","OXY":"occidental","207940.KS":"samsung biologics 삼바 삼성바이오",
  "SRE":"sempra","XEL":"xcel energy","LHX":"l3harris","F":"ford","VST":"vistra","HEIA.AS":"heineken","NKE":"nike","AZO":"autozone","INFY":"infosys","ZS":"zscaler","PYPL":"paypal",
  "SE":"sea limited 쇼피","CMG":"chipotle","P911.DE":"porsche","BN.PA":"danone","HMC":"honda","ADSK":"autodesk","YUM":"yum brands","MARUTI.NS":"maruti suzuki"
};
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const sNorm = t => String(t || "").normalize("NFC").toLowerCase().replace(/[\s·.,'’&()\-]/g, "");
const sCho = t => [...sNorm(t)].map(ch => {
  const k = ch.charCodeAt(0) - 0xAC00;
  return k >= 0 && k < 11172 ? CHO[Math.floor(k / 588)] : ch;
}).join("");

/* 낮을수록 먼저: 0 정확히 일치 · 1 앞부분 일치 · 2 중간 일치 · 3 섹터 일치 · -1 불일치 */
function searchScore(s, q) {
  const alias = SEARCH_ALIAS[s.ticker] || "";
  const keys = [s.name, s.ticker, s.ticker.split(".")[0], alias, ...alias.split(" ")].map(sNorm).filter(Boolean);
  if (keys.includes(q)) return 0;
  if (keys.some(k => k.startsWith(q))) return 1;
  if (/^[ㄱ-ㅎ]+$/.test(q)) {
    const c = sCho(s.name);
    return c.startsWith(q) ? 1 : q.length > 1 && c.includes(q) ? 2 : -1;
  }
  if (q.length > 1 && keys.some(k => k.includes(q))) return 2;
  if (q.length > 1 && sNorm(s.sector).includes(q)) return 3;
  return -1;
}
function searchStocks(stocks, raw) {
  const q = sNorm(raw);
  if (!q) return [];
  return stocks.map(s => ({ s, p: searchScore(s, q) })).filter(x => x.p >= 0)
    .sort((a, b) => a.p - b.p || (a.s.rank ?? 9999) - (b.s.rank ?? 9999)).map(x => x.s);
}
