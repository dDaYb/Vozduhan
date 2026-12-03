/**
 * Vozduhan Air Quality Card for Home Assistant Lovelace
 * Custom Web Component tailored for Pi5 Bubble theme (dark & light) and ESPHome Vozduhan station.
 */

const CARD_VERSION = '1.1.0';

const ENGLISH = {
  'Отлично': 'Excellent',
  'Свежий и чистый воздух': 'Fresh, clean air',
  'Умеренно': 'Moderate',
  'Допустимое качество воздуха': 'Acceptable air quality',
  'Душно': 'Stuffy',
  'Пора проветрить комнату': 'Time to air out the room',
  'Плохо': 'Poor',
  'Воздух тяжёлый — откройте окно': 'Stale air — open a window',
  'Опасно': 'Hazardous',
  'Критически низкое качество воздуха': 'Critically poor air quality',
  'Нет данных': 'No data',
  'Ожидание показаний датчиков': 'Waiting for sensor readings',
  'Свежо': 'Fresh',
  'Норма': 'Normal',
  'Очень сухо': 'Very dry',
  'Суховато': 'Slightly dry',
  'Комфорт': 'Comfortable',
  'Влажно': 'Humid',
  'Прохладно': 'Cool',
  'Тепло': 'Warm',
  'Жарко': 'Hot',
  'Пониженное': 'Low',
  'Повышенное': 'High',
  'Качество воздуха': 'Air quality',
  'Гостиная · Vozduhan': 'Living room · Vozduhan',
  'Климат': 'Climate',
  'Давл.': 'Pressure',
  'Открыть историю AQI': 'Open AQI history',
  'индекс': 'score',
  'мкг/м³': 'µg/m³',
  'мкг': 'µg/m³',
  'Температура': 'Temperature',
  'Влажность': 'Humidity',
  'Давление': 'Pressure',
  'Цвет и яркость': 'Color and brightness',
  'Авто-цвет': 'Auto color',
  'Продувка': 'Clean fan',
  'Старт ✓': 'Started ✓',
  'Ещё раз?': 'Confirm?',
  'мин': 'min',
  'макс': 'max',
  'нет связи': 'offline',
  'гПа': 'hPa',
  'мм': 'mmHg',
  'мм рт.': 'mmHg',
  'влажность': 'humidity',
  'Ожидание телеметрии...': 'Waiting for readings...',
  'Пыль': 'Particles',
};

const DEFAULT_ENTITIES = {
  co2: 'sensor.gostinaia_datchik_kachestva_vozdukha_co2',
  pm1: 'sensor.gostinaia_datchik_kachestva_vozdukha_pm1_0',
  pm25: 'sensor.gostinaia_datchik_kachestva_vozdukha_pm2_5',
  pm4: 'sensor.gostinaia_datchik_kachestva_vozdukha_pm4_0',
  pm10: 'sensor.gostinaia_datchik_kachestva_vozdukha_pm10_0',
  aqi: 'sensor.gostinaia_datchik_kachestva_vozdukha_air_quality_index_aqi',
  aqi_status: 'sensor.gostinaia_datchik_kachestva_vozdukha_air_quality_status',
  temperature: 'sensor.gostinaia_datchik_kachestva_vozdukha_temperature',
  humidity: 'sensor.gostinaia_datchik_kachestva_vozdukha_humidity',
  pressure: 'sensor.gostinaia_datchik_kachestva_vozdukha_pressure',
  status: 'binary_sensor.gostinaia_datchik_kachestva_vozdukha_status',
  led: 'light.gostinaia_datchik_kachestva_vozdukha_aqi_led',
  led_auto: 'switch.gostinaia_datchik_kachestva_vozdukha_aqi_led_auto_color',
  clean_fan: 'button.gostinaia_datchik_kachestva_vozdukha_sps30_clean_fan',
};

const LEVELS = [
  {
    id: 0,
    label: 'Отлично',
    headline: 'Свежий и чистый воздух',
    color: '#22c55e',
    rgb: '34, 197, 94',
  },
  {
    id: 1,
    label: 'Умеренно',
    headline: 'Допустимое качество воздуха',
    color: '#eab308',
    rgb: '234, 179, 8',
  },
  {
    id: 2,
    label: 'Душно',
    headline: 'Пора проветрить комнату',
    color: '#f97316',
    rgb: '249, 115, 22',
  },
  {
    id: 3,
    label: 'Плохо',
    headline: 'Воздух тяжёлый — откройте окно',
    color: '#ef4444',
    rgb: '239, 68, 68',
  },
  {
    id: 4,
    label: 'Опасно',
    headline: 'Критически низкое качество воздуха',
    color: '#a855f7',
    rgb: '168, 85, 247',
  },
];

const UNKNOWN_LEVEL = {
  id: -1,
  label: 'Нет данных',
  headline: 'Ожидание показаний датчиков',
  color: '#64748b',
  rgb: '100, 116, 139',
};

const ICONS = {
  air: 'M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2m0 2a8 8 0 0 0-8 8 8 8 0 0 0 8 8 8 8 0 0 0 8-8 8 8 0 0 0-8-8m-1.5 5.5c1.1 0 2 .9 2 2s-.9 2-2 2H6v-1.5h4.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H7V9.5h3.5m4-2c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5H8V11h6.5c.55 0 1-.45 1-1s-.45-1-1-1H11V7.5h3.5m-1 7.5c1.1 0 2 .9 2 2s-.9 2-2 2H9v-1.5h4.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H6V15h7.5Z',
  co2: 'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96Z',
  dust: 'M14 2v2h4.2l-1.9 1.9 1.4 1.4 1.9-1.9V9.6h2V2h-7.6M5.2 6.8l2.1 2.1L5.9 10.3 3.8 8.2 2.4 9.6 4.5 11.7l-1.4 1.4-2.1-2.1L1 12.4V20h7.6v-2H4.4l1.9-1.9-1.4-1.4L3 16.6v-4.2l.8-.8 2.1 2.1 1.4-1.4-2.1-2.1 1.4-1.4 2.1 2.1 1.4-1.4-2.1-2.1 1.4-1.4 2.1 2.1 1.4-1.4-2.1-2.1 1.4-1.4-2.1-2.1-1.4 1.4Z',
  temp: 'M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0m-3-9a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1Z',
  humidity: 'M12 20a6 6 0 0 1-6-6c0-4 6-10.75 6-10.75S18 10 18 14a6 6 0 0 1-6 6Z',
  pressure: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8m4.24-11.24-5.13 2.57a1.5 1.5 0 0 0-.68.68L7.86 17.14l5.13-2.57a1.5 1.5 0 0 0 .68-.68l2.57-5.13Z',
  led: 'M12 6a4 4 0 0 0-4 4v5H6v2h12v-2h-2v-5a4 4 0 0 0-4-4m-3 13v2h2v-2H9m4 0v2h2v-2h-2M12 2v2h-1V2h1m5.66 1.76-1.41 1.41.71.71 1.41-1.41-.71-.71M6.34 3.76l-.71.71 1.41 1.41.71-.71-1.41-1.41Z',
  palette: 'M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8m-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12m3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8m5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8m3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5Z',
  fan: 'M12 11a1 1 0 1 0 1 1 1 1 0 0 0-1-1m.5-9c4.5 0 4.6 3.57 2.23 4.75-1.46.72-1.82 2.22-1.21 3.45.28-.13.59-.2.91-.2 1.66 0 3.07 1.35 3.07 3 0 1.24-.75 2.3-1.82 2.76 1.74 1.35 4.32.72 4.32-1.76 0-3.5-2.88-5-4.5-6.5C14.1 6.2 14 2 12.5 2M12 22c-4.5 0-4.6-3.57-2.23-4.75 1.46-.72 1.82-2.22 1.21-3.45-.28.13-.59.2-.91.2-1.66 0-3.07-1.35-3.07-3 0-1.24.75-2.3 1.82-2.76C7.08 6.89 4.5 7.52 4.5 10c0 3.5 2.88 5 4.5 6.5 1.4 1.3 1.5 5.5 3 5.5m-10-9.5c0-4.5 3.57-4.6 4.75-2.23.72 1.46 2.22 1.82 3.45 1.21-.13-.28-.2-.59-.2-.91 0-1.66 1.35-3.07 3-3.07 1.24 0 2.3.75 2.76 1.82 1.35-1.74.72-4.32-1.76-4.32-3.5 0-5 2.88-6.5 4.5C6.2 10.9 2 11 2 12.5m20 0c0 4.5-3.57 4.6-4.75 2.23-.72-1.46-2.22-1.82-3.45-1.21.13.28.2.59.2.91 0 1.66-1.35 3.07-3 3.07-1.24 0-2.3-.75-2.76-1.82-1.35 1.74-.72 4.32 1.76 4.32 3.5 0 5-2.88 6.5-4.5 1.3-1.4 5.5-1.5 5.5-3Z',
  tip: 'M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9v1Z',
  chevron: 'M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.42Z',
  dots: 'M12 16a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2m0-6a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2m0-6a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2Z',
};

function svgIcon(path, size = 18) {
  return `<svg class="vz-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function numState(hass, entityId) {
  if (!hass || !entityId) return null;
  const st = hass.states[entityId];
  if (!st || st.state === 'unknown' || st.state === 'unavailable') return null;
  const n = Number(st.state);
  return Number.isFinite(n) ? n : null;
}

function co2Level(co2) {
  if (co2 === null) return -1;
  if (co2 < 800) return 0;
  if (co2 < 1200) return 1;
  if (co2 < 1600) return 2;
  if (co2 < 2000) return 3;
  return 4;
}

function co2Label(lvl) {
  return ['Свежо', 'Норма', 'Душно', 'Плохо', 'Опасно'][lvl] ?? 'Нет данных';
}

function aqiLevel(aqi) {
  if (aqi === null || aqi < 0) return -1;
  if (aqi <= 50) return 0;
  if (aqi <= 100) return 1;
  if (aqi <= 150) return 2;
  if (aqi <= 200) return 3;
  return 4;
}

function pm25Level(pm25) {
  if (pm25 === null || pm25 < 0) return -1;
  if (pm25 <= 9.0) return 0;
  if (pm25 <= 35.4) return 1;
  if (pm25 <= 55.4) return 2;
  if (pm25 <= 125.4) return 3;
  return 4;
}

function computeComfortScore(co2, aqi, humidity) {
  let co2Score = 100;
  if (co2 !== null) {
    if (co2 <= 450) co2Score = 100;
    else if (co2 <= 800) co2Score = 100 - ((co2 - 450) / 350) * 18;
    else if (co2 <= 1200) co2Score = 82 - ((co2 - 800) / 400) * 24;
    else if (co2 <= 1600) co2Score = 58 - ((co2 - 1200) / 400) * 24;
    else if (co2 <= 2000) co2Score = 34 - ((co2 - 1600) / 400) * 19;
    else co2Score = Math.max(0, 15 - (co2 - 2000) / 100);
  }

  let aqiScore = 100;
  if (aqi !== null) {
    if (aqi <= 50) aqiScore = 100 - (aqi / 50) * 22;
    else if (aqi <= 100) aqiScore = 78 - ((aqi - 50) / 50) * 23;
    else if (aqi <= 150) aqiScore = 55 - ((aqi - 100) / 50) * 20;
    else if (aqi <= 200) aqiScore = 35 - ((aqi - 150) / 50) * 17;
    else aqiScore = Math.max(0, 18 - (aqi - 200) / 20);
  }

  if (co2 === null && aqi === null) return null;

  let humPenalty = 0;
  if (humidity !== null) {
    if (humidity < 30) humPenalty = Math.min(8, ((30 - humidity) / 20) * 8);
    else if (humidity > 65) humPenalty = Math.min(8, ((humidity - 65) / 20) * 8);
  }

  return Math.round(clamp(Math.min(co2Score, aqiScore) - humPenalty, 0, 100));
}

function humidityMeta(h) {
  if (h === null) return { text: '—', color: 'var(--secondary-text-color)' };
  if (h < 25) return { text: 'Очень сухо', color: '#f97316' };
  if (h < 38) return { text: 'Суховато', color: '#eab308' };
  if (h <= 60) return { text: 'Комфорт', color: '#22c55e' };
  return { text: 'Влажно', color: '#38bdf8' };
}

function tempMeta(t) {
  if (t === null) return { text: '—', color: 'var(--secondary-text-color)' };
  if (t < 19.5) return { text: 'Прохладно', color: '#38bdf8' };
  if (t <= 25.5) return { text: 'Комфорт', color: '#22c55e' };
  if (t <= 27.5) return { text: 'Тепло', color: '#eab308' };
  return { text: 'Жарко', color: '#f97316' };
}

function pressureValues(hass, entityId) {
  const st = hass?.states?.[entityId];
  if (!st || st.state === 'unknown' || st.state === 'unavailable') return null;
  const raw = Number(st.state);
  if (!Number.isFinite(raw)) return null;
  const unit = (st.attributes?.unit_of_measurement || 'hPa').trim();
  let mmHg, hPa;
  if (unit === 'mmHg' || unit.includes('мм')) {
    mmHg = raw;
    hPa = raw / 0.750062;
  } else if (unit === 'kPa') {
    mmHg = raw * 7.50062;
    hPa = raw * 10;
  } else {
    hPa = raw;
    mmHg = raw * 0.750062;
  }
  let hint = 'Норма';
  let color = '#22c55e';
  if (mmHg < 742) {
    hint = 'Пониженное';
    color = '#38bdf8';
  } else if (mmHg > 760) {
    hint = 'Повышенное';
    color = '#eab308';
  }
  return { mmHg, hPa, hint, color };
}

function buildAdvice(co2, pm25, aqi, humidity, temp, english) {
  if (co2 !== null && co2 >= 1600) {
    return {
      tone: '#ef4444',
      text: english
        ? `Critically high CO₂ (${Math.round(co2)} ppm). Open a window or increase ventilation.`
        : `Критически высокий CO₂ (${Math.round(co2)} ppm) — срочно откройте окно или включите приток.`,
    };
  }
  if (co2 !== null && co2 >= 1200) {
    const dryAir = english ? ' The air is also dry; a humidifier can help.' : ' И очень сухо — поможет увлажнитель.';
    const extra = humidity !== null && humidity < 30 ? dryAir : '';
    return {
      tone: '#f97316',
      text: english
        ? `Time to ventilate: CO₂ is at ${Math.round(co2)} ppm.${extra}`
        : `Пора проветрить: CO₂ поднялся до ${Math.round(co2)} ppm.${extra}`,
    };
  }
  if (pm25 !== null && pm25 > 35.4) {
    return {
      tone: '#f97316',
      text: english
        ? `Elevated PM2.5 (${pm25.toFixed(1)} µg/m³, AQI ${Math.round(aqi ?? 0)}). Consider air filtration.`
        : `Повышена концентрация пыли PM2.5 (${pm25.toFixed(1)} мкг/м³, AQI ${Math.round(aqi ?? 0)}) — желательна фильтрация.`,
    };
  }
  if (humidity !== null && humidity < 30) {
    return {
      tone: '#eab308',
      text: english
        ? `Very dry air (${humidity.toFixed(0)}%). A humidifier can help bring humidity toward 40–60%.`
        : `Воздух очень сухой (${humidity.toFixed(0)}%) — для комфорта лучше включить увлажнитель (норма 40–60%).`,
    };
  }
  if (co2 !== null && co2 >= 800) {
    return {
      tone: '#eab308',
      text: english
        ? `Moderate CO₂ (${Math.round(co2)} ppm). Briefly air out the room.`
        : `Умеренный CO₂ (${Math.round(co2)} ppm) — лёгкое проветривание вернёт свежесть.`,
    };
  }
  if (temp !== null && temp > 26.5) {
    return {
      tone: '#eab308',
      text: english
        ? `The room is warm (${temp.toFixed(1)}°C) and the air is clean.`
        : `В комнате тепло (${temp.toFixed(1)}°C) при чистом воздухе.`,
    };
  }
  return {
    tone: '#22c55e',
    text: english
      ? `Fresh air, low particle levels and comfortable humidity.`
      : 'Воздух свежий, чистый по частицам и в комфортном балансе.',
  };
}

function buildSparklinePaths(values, width = 160, height = 32, padY = 3) {
  if (!values || values.length < 2) return null;
  let min = Infinity;
  let max = -Infinity;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const span = max - min;
  const innerH = height - padY * 2;
  const stepX = width / (values.length - 1);
  const pts = values.map((v, i) => {
    const x = i * stepX;
    const norm = span < 1e-6 ? 0.5 : (v - min) / span;
    const y = height - padY - norm * innerH;
    return [x, y];
  });
  let line = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = ((x0 + x1) / 2).toFixed(1);
    line += ` C ${cx} ${y0.toFixed(1)}, ${cx} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  const area = `${line} L ${width.toFixed(1)} ${height} L 0 ${height} Z`;
  return { line, area, min, max };
}

function downsampleSeries(rawPoints, buckets = 36) {
  if (!Array.isArray(rawPoints) || rawPoints.length === 0) return [];
  const nums = [];
  for (const pt of rawPoints) {
    const raw = pt?.state !== undefined ? pt.state : pt?.s;
    const v = Number(raw);
    if (Number.isFinite(v)) nums.push(v);
  }
  if (nums.length <= buckets) return nums;
  const out = [];
  const step = nums.length / buckets;
  for (let i = 0; i < buckets; i++) {
    const start = Math.floor(i * step);
    const end = Math.max(start + 1, Math.floor((i + 1) * step));
    let sum = 0;
    for (let j = start; j < end; j++) sum += nums[j];
    out.push(sum / (end - start));
  }
  return out;
}

class VozduhanAirCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._built = false;
    this._history = {};
    this._lastHistoryFetch = 0;
    this._fetchingHistory = false;
    this._cleanConfirmUntil = 0;
    this._cleanSentUntil = 0;
    this._confirmTimer = null;
  }

  static getConfigElement() {
    return document.createElement('vozduhan-air-card-editor');
  }

  _t(text) {
    return this._config.language === 'en' ? (ENGLISH[text] ?? text) : text;
  }

  static getStubConfig() {
    return {
      language: 'ru',
      layout: 'full',
      show_controls: true,
      show_sparklines: true,
      show_advice: true,
      pressure_unit: 'mmHg',
      entities: { ...DEFAULT_ENTITIES },
    };
  }

  setConfig(config) {
    this._config = {
      language: config?.language === 'en' ? 'en' : 'ru',
      title: config?.title ?? 'Качество воздуха',
      subtitle: config?.subtitle ?? 'Гостиная · Vozduhan',
      layout: config?.layout === 'compact' ? 'compact' : 'full',
      show_controls: config?.show_controls !== false,
      show_sparklines: config?.show_sparklines !== false,
      show_advice: config?.show_advice !== false,
      pressure_unit: config?.pressure_unit || 'mmHg',
      hours_to_show: Number(config?.hours_to_show) > 0 ? Number(config.hours_to_show) : 24,
      tap_action: config?.tap_action || null,
      entities: { ...DEFAULT_ENTITIES, ...(config?.entities || {}) },
    };
    this._built = false;
    this._renderSkeleton();
    if (this._hass) this._update();
  }

  getCardSize() {
    return this._config?.layout === 'compact' ? 2 : 8;
  }

  getGridOptions() {
    if (this._config?.layout === 'compact') {
      return { columns: 12, min_columns: 6, rows: 'auto' };
    }
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) {
      this._renderSkeleton();
    }
    this._update();
    this._maybeFetchHistory();
  }

  disconnectedCallback() {
    if (this._confirmTimer) {
      clearTimeout(this._confirmTimer);
      this._confirmTimer = null;
    }
  }

  _fireMoreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        detail: { entityId },
        bubbles: true,
        composed: true,
      })
    );
  }

  _handleCardTap() {
    const ta = this._config?.tap_action;
    if (!ta || ta.action === 'none') {
      this._fireMoreInfo(this._config?.entities?.co2);
      return;
    }
    if (ta.action === 'navigate' && ta.navigation_path) {
      window.history.pushState(null, '', ta.navigation_path);
      window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
      return;
    }
    if (ta.action === 'more-info') {
      this._fireMoreInfo(ta.entity || this._config?.entities?.co2);
    }
  }

  async _maybeFetchHistory() {
    if (
      !this._hass ||
      !this._config ||
      this._config.layout === 'compact' ||
      !this._config.show_sparklines ||
      typeof this._hass.callApi !== 'function'
    ) {
      return;
    }
    const now = Date.now();
    if (this._fetchingHistory || now - this._lastHistoryFetch < 120000) return;

    const e = this._config.entities;
    const targetIds = [e.co2, e.pm25, e.temperature, e.humidity].filter(Boolean);
    if (!targetIds.length) return;

    this._fetchingHistory = true;
    try {
      const start = new Date(now - this._config.hours_to_show * 3600 * 1000).toISOString();
      const url = `history/period/${encodeURIComponent(start)}?filter_entity_id=${encodeURIComponent(
        targetIds.join(',')
      )}&minimal_response&no_attributes&significant_changes_only=0`;
      const res = await this._hass.callApi('GET', url);
      if (Array.isArray(res)) {
        const next = {};
        for (const series of res) {
          if (Array.isArray(series) && series.length && series[0].entity_id) {
            next[series[0].entity_id] = downsampleSeries(series, 40);
          }
        }
        this._history = next;
        this._lastHistoryFetch = Date.now();
        this._updateSparklines();
      }
    } catch (_err) {
      // Silently ignore history errors so card remains responsive offline/in preview
      this._lastHistoryFetch = Date.now();
    } finally {
      this._fetchingHistory = false;
    }
  }

  _callService(domain, service, entityId) {
    if (!this._hass || !entityId) return;
    this._hass.callService(domain, service, { entity_id: entityId });
  }

  _styles() {
    return `
      :host {
        display: block;
        --vz-accent: #8bd5ca;
        --vz-rgb: 139, 213, 202;
        --vz-bg: var(--ha-card-background, var(--card-background-color, #202735));
        --vz-surface: var(--bubble-secondary-background-color, var(--secondary-background-color, rgba(127, 145, 175, 0.14)));
        --vz-text: var(--primary-text-color, #edf2fa);
        --vz-muted: var(--secondary-text-color, #a8b6ca);
        --vz-subtle: var(--disabled-text-color, #738096);
        --vz-border: var(--divider-color, rgba(148, 163, 184, 0.2));
        --vz-radius: var(--ha-card-border-radius, 24px);
      }

      ha-card {
        position: relative;
        overflow: hidden;
        background: var(--vz-bg);
        color: var(--vz-text);
        border-radius: var(--vz-radius);
        border: var(--ha-card-border-width, 0px) solid var(--ha-card-border-color, transparent);
        box-shadow: var(--ha-card-box-shadow, none);
        container-type: inline-size;
        font-family: var(--ha-font-family-body, Roboto, system-ui, -apple-system, sans-serif);
      }

      .vz-glow {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          radial-gradient(circle at 92% 6%, rgba(var(--vz-rgb), 0.18) 0%, rgba(var(--vz-rgb), 0.04) 38%, transparent 70%),
          radial-gradient(circle at 12% 100%, rgba(var(--vz-rgb), 0.08) 0%, transparent 55%);
        transition: background 0.5s ease;
      }

      .vz-wrap {
        position: relative;
        z-index: 1;
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* Header */
      .vz-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .vz-title-group {
        display: flex;
        align-items: center;
        gap: 11px;
        min-width: 0;
      }

      .vz-icon-badge {
        width: 40px;
        height: 40px;
        border-radius: 14px;
        background: rgba(var(--vz-rgb), 0.16);
        color: var(--vz-accent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border: 1px solid rgba(var(--vz-rgb), 0.25);
        transition: color 0.4s ease, background 0.4s ease, border-color 0.4s ease;
      }

      .vz-titles {
        min-width: 0;
      }

      .vz-title {
        font-size: 16px;
        font-weight: 700;
        line-height: 1.25;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .vz-subtitle {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 2px;
        font-size: 12px;
        color: var(--vz-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .vz-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #22c55e;
        flex-shrink: 0;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18);
      }

      .vz-dot.offline {
        background: #ef4444;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
      }

      .vz-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.01em;
        color: var(--vz-accent);
        background: rgba(var(--vz-rgb), 0.15);
        border: 1px solid rgba(var(--vz-rgb), 0.32);
        flex-shrink: 0;
        transition: all 0.4s ease;
      }

      /* Hero Ring + Headline */
      .vz-hero {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 16px;
        padding: 14px 16px;
        border-radius: 20px;
        background: var(--vz-surface);
        border: 1px solid rgba(var(--vz-rgb), 0.16);
      }

      .vz-ring-box {
        position: relative;
        width: 102px;
        height: 102px;
        flex-shrink: 0;
        cursor: pointer;
      }

      .vz-ring-svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      .vz-ring-track {
        fill: none;
        stroke: var(--vz-border);
        stroke-width: 9;
        stroke-linecap: round;
        opacity: 0.78;
      }

      .vz-ring-arc {
        fill: none;
        stroke: var(--vz-accent);
        stroke-width: 9;
        stroke-linecap: round;
        transition: stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.4s ease;
        filter: drop-shadow(0 0 6px rgba(var(--vz-rgb), 0.45));
      }

      .vz-ring-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        pointer-events: none;
      }

      .vz-ring-score {
        font-size: 27px;
        font-weight: 800;
        line-height: 1;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.03em;
      }

      .vz-ring-caption {
        margin-top: 3px;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--vz-muted);
      }

      .vz-hero-info {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .vz-headline {
        font-size: 16px;
        font-weight: 700;
        line-height: 1.25;
        letter-spacing: -0.01em;
      }

      .vz-subheadline {
        font-size: 12.5px;
        color: var(--vz-muted);
        line-height: 1.35;
      }

      .vz-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .vz-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 9px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 600;
        background: rgba(127, 145, 175, 0.14);
        color: var(--vz-text);
        font-variant-numeric: tabular-nums;
      }

      .vz-chip-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      /* Primary Bento 2-Col */
      .vz-bento-main {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .vz-tile {
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 13px 14px 11px;
        border-radius: 18px;
        background: var(--vz-surface);
        border: 1px solid transparent;
        cursor: pointer;
        transition: transform 0.15s ease, border-color 0.25s ease, background 0.25s ease;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }

      .vz-tile:hover {
        border-color: rgba(var(--vz-rgb), 0.35);
      }

      .vz-tile:active {
        transform: scale(0.985);
      }

      .vz-tile-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }

      .vz-tile-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        color: var(--vz-muted);
      }

      .vz-mini-pill {
        font-size: 10.5px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        font-variant-numeric: tabular-nums;
      }

      .vz-val-row {
        display: flex;
        align-items: baseline;
        gap: 5px;
      }

      .vz-val {
        font-size: 25px;
        font-weight: 800;
        line-height: 1.05;
        letter-spacing: -0.025em;
        font-variant-numeric: tabular-nums;
      }

      .vz-unit {
        font-size: 12px;
        font-weight: 600;
        color: var(--vz-muted);
      }

      /* Threshold Progress Bar */
      .vz-scale-wrap {
        position: relative;
        height: 6px;
        border-radius: 999px;
        background: rgba(127, 145, 175, 0.18);
        margin: 2px 0;
      }

      .vz-scale-bar {
        width: 100%;
        height: 100%;
        border-radius: 999px;
        opacity: 0.85;
      }

      .vz-scale-co2 {
        background: linear-gradient(90deg, #22c55e 0%, #eab308 38%, #f97316 62%, #ef4444 82%, #a855f7 100%);
      }

      .vz-scale-pm {
        background: linear-gradient(90deg, #22c55e 0%, #eab308 30%, #f97316 60%, #ef4444 85%, #a855f7 100%);
      }

      .vz-scale-thumb {
        position: absolute;
        top: 50%;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: #ffffff;
        border: 2.5px solid var(--vz-text);
        transform: translate(-50%, -50%);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
        transition: left 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease;
      }

      /* Sparkline */
      .vz-spark-wrap {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin-top: 2px;
      }

      .vz-spark-svg {
        width: 100%;
        height: 30px;
        display: block;
        overflow: visible;
      }

      .vz-spark-meta {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: var(--vz-subtle);
        font-variant-numeric: tabular-nums;
      }

      /* PM Spectrum Strip */
      .vz-pm-strip {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
        padding: 11px 12px;
        border-radius: 18px;
        background: var(--vz-surface);
      }

      .vz-pm-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 4px 6px;
        border-radius: 10px;
        cursor: pointer;
        transition: background 0.2s ease;
      }

      .vz-pm-item:hover {
        background: rgba(127, 145, 175, 0.14);
      }

      .vz-pm-name {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--vz-muted);
        letter-spacing: 0.02em;
      }

      .vz-pm-num {
        font-size: 14px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }

      .vz-pm-num small {
        font-size: 10px;
        font-weight: 500;
        color: var(--vz-subtle);
      }

      .vz-pm-bar-bg {
        height: 3px;
        border-radius: 999px;
        background: rgba(127, 145, 175, 0.2);
        overflow: hidden;
      }

      .vz-pm-bar-fill {
        height: 100%;
        border-radius: 999px;
        background: var(--vz-primary, var(--primary-color, #8bd5ca));
        transition: width 0.5s ease;
      }

      /* Climate Trio */
      .vz-climate {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .vz-cl-tile {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 11px 12px;
        border-radius: 18px;
        background: var(--vz-surface);
        border: 1px solid transparent;
        cursor: pointer;
        transition: border-color 0.2s ease, transform 0.15s ease;
      }

      .vz-cl-tile:hover {
        border-color: rgba(var(--vz-rgb), 0.3);
      }

      .vz-cl-tile:active {
        transform: scale(0.985);
      }

      .vz-cl-top {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--vz-muted);
      }

      .vz-cl-val {
        font-size: 19px;
        font-weight: 800;
        line-height: 1.15;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.02em;
      }

      .vz-cl-val small {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--vz-muted);
      }

      .vz-cl-hint {
        font-size: 11px;
        font-weight: 600;
        color: var(--vz-muted);
      }

      /* Advice Banner */
      .vz-advice {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        padding: 10px 13px;
        border-radius: 16px;
        background: rgba(var(--vz-rgb), 0.1);
        border: 1px solid rgba(var(--vz-rgb), 0.2);
        font-size: 12.5px;
        line-height: 1.4;
        color: var(--vz-text);
      }

      .vz-advice-ico {
        flex-shrink: 0;
        margin-top: 1px;
      }

      /* Quick Controls Footer */
      .vz-controls {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr);
        gap: 8px;
      }

      .vz-ctrl-split {
        display: flex;
        align-items: stretch;
        border-radius: 14px;
        background: var(--vz-surface);
        border: 1px solid transparent;
        overflow: hidden;
        transition: background 0.2s ease, border-color 0.2s ease;
        min-width: 0;
      }

      .vz-ctrl-split:hover {
        border-color: var(--vz-border);
      }

      .vz-ctrl-split.active {
        background: rgba(139, 213, 202, 0.16);
        border-color: rgba(139, 213, 202, 0.35);
      }

      .vz-ctrl-main {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 9px 6px 9px 11px;
        border: none;
        background: transparent;
        color: var(--vz-text);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        text-align: left;
      }

      .vz-ctrl-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 9px 11px;
        border-radius: 14px;
        background: var(--vz-surface);
        border: 1px solid transparent;
        color: var(--vz-text);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s ease, border-color 0.2s ease, transform 0.12s ease;
        min-width: 0;
      }

      .vz-ctrl-btn:hover {
        border-color: var(--vz-border);
      }

      .vz-ctrl-btn:active,
      .vz-ctrl-main:active {
        transform: scale(0.97);
      }

      .vz-ctrl-btn.active {
        background: rgba(139, 213, 202, 0.16);
        border-color: rgba(139, 213, 202, 0.35);
      }

      .vz-ctrl-btn.confirming {
        background: rgba(249, 115, 22, 0.2);
        border-color: rgba(249, 115, 22, 0.55);
        color: #fb923c;
      }

      .vz-ctrl-left {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
      }

      .vz-ctrl-text {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .vz-led-swatch {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 1px solid rgba(255, 255, 255, 0.45);
      }

      .vz-ctrl-more {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        border: none;
        background: transparent;
        color: var(--vz-muted);
        flex-shrink: 0;
        cursor: pointer;
        padding: 0;
      }

      .vz-ctrl-more:hover {
        background: rgba(127, 145, 175, 0.2);
        color: var(--vz-text);
      }

      /* Compact Layout */
      .vz-compact {
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 11px;
        cursor: pointer;
        transition: background 0.2s ease;
      }

      .vz-compact-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .vz-compact-left {
        display: flex;
        align-items: center;
        gap: 11px;
        min-width: 0;
      }

      .vz-compact-ring {
        position: relative;
        width: 48px;
        height: 48px;
        flex-shrink: 0;
      }

      .vz-compact-ring .vz-ring-score {
        font-size: 14px;
      }

      .vz-compact-right {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .vz-compact-metrics {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 7px;
      }

      .vz-cm-pill {
        display: flex;
        flex-direction: column;
        gap: 1px;
        padding: 7px 9px;
        border-radius: 12px;
        background: var(--vz-surface);
      }

      .vz-cm-k {
        font-size: 10px;
        font-weight: 700;
        color: var(--vz-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }

      .vz-cm-v {
        font-size: 13.5px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .vz-cm-v small {
        font-size: 10px;
        font-weight: 600;
        color: var(--vz-muted);
      }

      @container (max-width: 350px) {
        .vz-bento-main {
          grid-template-columns: 1fr;
        }
        .vz-climate {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .vz-controls {
          grid-template-columns: 1fr;
        }
        .vz-compact-metrics {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @container (min-width: 560px) {
        .vz-wrap {
          padding: 20px 22px;
        }
        .vz-hero {
          padding: 16px 20px;
          gap: 20px;
        }
        .vz-ring-box {
          width: 112px;
          height: 112px;
        }
        .vz-ring-score {
          font-size: 30px;
        }
      }
    `;
  }

  _renderSkeleton() {
    if (!this.shadowRoot || !this._config) return;
    const isCompact = this._config.layout === 'compact';

    if (isCompact) {
      this.shadowRoot.innerHTML = `
        <style>${this._styles()}</style>
        <ha-card>
          <div class="vz-glow"></div>
          <div class="vz-wrap vz-compact" id="compact-root">
            <div class="vz-compact-top">
              <div class="vz-compact-left">
                <div class="vz-compact-ring">
                  <svg class="vz-ring-svg" viewBox="0 0 120 120">
                    <circle class="vz-ring-track" cx="60" cy="60" r="46"
                      stroke-dasharray="216.77 289.03" transform="rotate(135 60 60)"/>
                    <circle class="vz-ring-arc" id="ring-arc" cx="60" cy="60" r="46"
                      stroke-dasharray="216.77 289.03" stroke-dashoffset="216.77"
                      transform="rotate(135 60 60)"/>
                  </svg>
                  <div class="vz-ring-center">
                    <span class="vz-ring-score" id="ring-score">—</span>
                  </div>
                </div>
                <div class="vz-titles">
                  <div class="vz-title" id="card-title"></div>
                  <div class="vz-subtitle">
                    <span class="vz-dot" id="conn-dot"></span>
                    <span id="card-subtitle"></span>
                  </div>
                </div>
              </div>
              <div class="vz-compact-right">
                <span class="vz-badge" id="status-badge">—</span>
                <span style="color:var(--vz-muted);display:flex">${svgIcon(ICONS.chevron, 18)}</span>
              </div>
            </div>
            <div class="vz-compact-metrics">
              <div class="vz-cm-pill"><span class="vz-cm-k">CO₂</span><span class="vz-cm-v" id="cm-co2">—</span></div>
              <div class="vz-cm-pill"><span class="vz-cm-k">PM2.5</span><span class="vz-cm-v" id="cm-pm25">—</span></div>
              <div class="vz-cm-pill"><span class="vz-cm-k">${this._t('Климат')}</span><span class="vz-cm-v" id="cm-th">—</span></div>
              <div class="vz-cm-pill"><span class="vz-cm-k">${this._t('Давл.')}</span><span class="vz-cm-v" id="cm-press">—</span></div>
            </div>
          </div>
        </ha-card>
      `;
      this.shadowRoot.getElementById('compact-root')?.addEventListener('click', () => this._handleCardTap());
      this._built = true;
      return;
    }

    const e = this._config.entities;
    const sparkBlock = (id) =>
      this._config.show_sparklines
        ? `<div class="vz-spark-wrap">
             <svg class="vz-spark-svg" viewBox="0 0 160 32" preserveAspectRatio="none" id="spark-${id}">
               <defs>
                 <linearGradient id="grad-${id}" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stop-color="currentColor" stop-opacity="0.30"/>
                   <stop offset="100%" stop-color="currentColor" stop-opacity="0.0"/>
                 </linearGradient>
               </defs>
               <path id="spark-area-${id}" fill="url(#grad-${id})" d=""/>
               <path id="spark-line-${id}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d=""/>
             </svg>
             <div class="vz-spark-meta">
               <span id="spark-min-${id}"></span>
               <span id="spark-max-${id}"></span>
             </div>
           </div>`
        : '';

    this.shadowRoot.innerHTML = `
      <style>${this._styles()}</style>
      <ha-card>
        <div class="vz-glow"></div>
        <div class="vz-wrap">
          <div class="vz-header">
            <div class="vz-title-group">
              <div class="vz-icon-badge">${svgIcon(ICONS.air, 22)}</div>
              <div class="vz-titles">
                <div class="vz-title" id="card-title"></div>
                <div class="vz-subtitle">
                  <span class="vz-dot" id="conn-dot"></span>
                  <span id="card-subtitle"></span>
                </div>
              </div>
            </div>
            <div class="vz-badge" id="status-badge">—</div>
          </div>

          <div class="vz-hero">
            <div class="vz-ring-box" id="hero-ring" title="${this._t('Открыть историю AQI')}">
              <svg class="vz-ring-svg" viewBox="0 0 120 120">
                <circle class="vz-ring-track" cx="60" cy="60" r="46"
                  stroke-dasharray="216.77 289.03" transform="rotate(135 60 60)"/>
                <circle class="vz-ring-arc" id="ring-arc" cx="60" cy="60" r="46"
                  stroke-dasharray="216.77 289.03" stroke-dashoffset="216.77"
                  transform="rotate(135 60 60)"/>
              </svg>
              <div class="vz-ring-center">
                <span class="vz-ring-score" id="ring-score">—</span>
                <span class="vz-ring-caption">${this._t('индекс')}</span>
              </div>
            </div>
            <div class="vz-hero-info">
              <div class="vz-headline" id="hero-headline">—</div>
              <div class="vz-subheadline" id="hero-sub">—</div>
              <div class="vz-chips" id="hero-chips"></div>
            </div>
          </div>

          <div class="vz-bento-main">
            <div class="vz-tile" id="tile-co2">
              <div class="vz-tile-head">
                <span class="vz-tile-label">${svgIcon(ICONS.co2, 16)} CO₂</span>
                <span class="vz-mini-pill" id="pill-co2">—</span>
              </div>
              <div class="vz-val-row">
                <span class="vz-val" id="val-co2">—</span>
                <span class="vz-unit">ppm</span>
              </div>
              <div class="vz-scale-wrap">
                <div class="vz-scale-bar vz-scale-co2"></div>
                <div class="vz-scale-thumb" id="thumb-co2" style="left:0%"></div>
              </div>
              ${sparkBlock('co2')}
            </div>

            <div class="vz-tile" id="tile-pm25">
              <div class="vz-tile-head">
                <span class="vz-tile-label">${svgIcon(ICONS.dust, 16)} PM2.5</span>
                <span class="vz-mini-pill" id="pill-aqi">AQI —</span>
              </div>
              <div class="vz-val-row">
                <span class="vz-val" id="val-pm25">—</span>
                <span class="vz-unit">${this._t('мкг/м³')}</span>
              </div>
              <div class="vz-scale-wrap">
                <div class="vz-scale-bar vz-scale-pm"></div>
                <div class="vz-scale-thumb" id="thumb-pm25" style="left:0%"></div>
              </div>
              ${sparkBlock('pm25')}
            </div>
          </div>

          <div class="vz-pm-strip">
            <div class="vz-pm-item" id="pm-item-1">
              <span class="vz-pm-name">PM1.0</span>
              <span class="vz-pm-num" id="val-pm1">—</span>
              <div class="vz-pm-bar-bg"><div class="vz-pm-bar-fill" id="bar-pm1" style="width:0%"></div></div>
            </div>
            <div class="vz-pm-item" id="pm-item-25">
              <span class="vz-pm-name">PM2.5</span>
              <span class="vz-pm-num" id="val-pm25s">—</span>
              <div class="vz-pm-bar-bg"><div class="vz-pm-bar-fill" id="bar-pm25s" style="width:0%"></div></div>
            </div>
            <div class="vz-pm-item" id="pm-item-4">
              <span class="vz-pm-name">PM4.0</span>
              <span class="vz-pm-num" id="val-pm4">—</span>
              <div class="vz-pm-bar-bg"><div class="vz-pm-bar-fill" id="bar-pm4" style="width:0%"></div></div>
            </div>
            <div class="vz-pm-item" id="pm-item-10">
              <span class="vz-pm-name">PM10</span>
              <span class="vz-pm-num" id="val-pm10">—</span>
              <div class="vz-pm-bar-bg"><div class="vz-pm-bar-fill" id="bar-pm10" style="width:0%"></div></div>
            </div>
          </div>

          <div class="vz-climate">
            <div class="vz-cl-tile" id="tile-temp">
              <span class="vz-cl-top">${svgIcon(ICONS.temp, 14)} ${this._t('Температура')}</span>
              <span class="vz-cl-val" id="val-temp">—</span>
              <span class="vz-cl-hint" id="hint-temp">—</span>
            </div>
            <div class="vz-cl-tile" id="tile-hum">
              <span class="vz-cl-top">${svgIcon(ICONS.humidity, 14)} ${this._t('Влажность')}</span>
              <span class="vz-cl-val" id="val-hum">—</span>
              <span class="vz-cl-hint" id="hint-hum">—</span>
            </div>
            <div class="vz-cl-tile" id="tile-press">
              <span class="vz-cl-top">${svgIcon(ICONS.pressure, 14)} ${this._t('Давление')}</span>
              <span class="vz-cl-val" id="val-press">—</span>
              <span class="vz-cl-hint" id="hint-press">—</span>
            </div>
          </div>

          ${
            this._config.show_advice
              ? `<div class="vz-advice" id="advice-box">
                   <span class="vz-advice-ico" id="advice-ico">${svgIcon(ICONS.tip, 17)}</span>
                   <span id="advice-text">—</span>
                 </div>`
              : ''
          }

          ${
            this._config.show_controls
              ? `<div class="vz-controls">
                   <div class="vz-ctrl-split" id="btn-led-wrap">
                     <button class="vz-ctrl-main" id="btn-led" type="button">
                       <span class="vz-led-swatch" id="led-swatch"></span>
                       <span class="vz-ctrl-text" id="led-label">LED</span>
                     </button>
                     <button class="vz-ctrl-more" id="btn-led-more" type="button" title="${this._t('Цвет и яркость')}">${svgIcon(ICONS.dots, 15)}</button>
                   </div>
                   <button class="vz-ctrl-btn" id="btn-auto" type="button">
                     <span class="vz-ctrl-left">
                       ${svgIcon(ICONS.palette, 15)}
                       <span class="vz-ctrl-text" id="auto-label">${this._t('Авто-цвет')}</span>
                     </span>
                   </button>
                   <button class="vz-ctrl-btn" id="btn-clean" type="button">
                     <span class="vz-ctrl-left">
                       ${svgIcon(ICONS.fan, 15)}
                       <span class="vz-ctrl-text" id="clean-label">${this._t('Продувка')}</span>
                     </span>
                   </button>
                 </div>`
              : ''
          }
        </div>
      </ha-card>
    `;

    const q = (id) => this.shadowRoot.getElementById(id);
    q('hero-ring')?.addEventListener('click', () => this._fireMoreInfo(e.aqi || e.co2));
    q('tile-co2')?.addEventListener('click', () => this._fireMoreInfo(e.co2));
    q('tile-pm25')?.addEventListener('click', () => this._fireMoreInfo(e.pm25));
    q('pm-item-1')?.addEventListener('click', () => this._fireMoreInfo(e.pm1));
    q('pm-item-25')?.addEventListener('click', () => this._fireMoreInfo(e.pm25));
    q('pm-item-4')?.addEventListener('click', () => this._fireMoreInfo(e.pm4));
    q('pm-item-10')?.addEventListener('click', () => this._fireMoreInfo(e.pm10));
    q('tile-temp')?.addEventListener('click', () => this._fireMoreInfo(e.temperature));
    q('tile-hum')?.addEventListener('click', () => this._fireMoreInfo(e.humidity));
    q('tile-press')?.addEventListener('click', () => this._fireMoreInfo(e.pressure));

    if (this._config.show_controls) {
      q('btn-led')?.addEventListener('click', () => this._callService('light', 'toggle', e.led));
      q('btn-led-more')?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this._fireMoreInfo(e.led);
      });
      q('btn-auto')?.addEventListener('click', () => this._callService('switch', 'toggle', e.led_auto));
      q('btn-clean')?.addEventListener('click', () => {
        const now = Date.now();
        if (now < this._cleanConfirmUntil) {
          this._cleanConfirmUntil = 0;
          this._cleanSentUntil = now + 3500;
          this._callService('button', 'press', e.clean_fan);
          this._updateCleanButton();
          if (this._confirmTimer) clearTimeout(this._confirmTimer);
          this._confirmTimer = setTimeout(() => this._updateCleanButton(), 3600);
        } else {
          this._cleanConfirmUntil = now + 4500;
          this._updateCleanButton();
          if (this._confirmTimer) clearTimeout(this._confirmTimer);
          this._confirmTimer = setTimeout(() => this._updateCleanButton(), 4600);
        }
      });
    }

    this._built = true;
  }

  _updateCleanButton() {
    const btn = this.shadowRoot?.getElementById('btn-clean');
    const lbl = this.shadowRoot?.getElementById('clean-label');
    if (!btn || !lbl) return;
    const now = Date.now();
    btn.classList.remove('confirming', 'active');
    if (now < this._cleanSentUntil) {
      btn.classList.add('active');
      lbl.textContent = this._t('Старт ✓');
    } else if (now < this._cleanConfirmUntil) {
      btn.classList.add('confirming');
      lbl.textContent = this._t('Ещё раз?');
    } else {
      lbl.textContent = this._t('Продувка');
    }
  }

  _updateSparklines() {
    if (!this._config || this._config.layout === 'compact' || !this._config.show_sparklines) return;
    const e = this._config.entities;
    const apply = (id, entityId, color, decimals) => {
      const series = this._history[entityId];
      const areaEl = this.shadowRoot.getElementById(`spark-area-${id}`);
      const lineEl = this.shadowRoot.getElementById(`spark-line-${id}`);
      const svgEl = this.shadowRoot.getElementById(`spark-${id}`);
      const minEl = this.shadowRoot.getElementById(`spark-min-${id}`);
      const maxEl = this.shadowRoot.getElementById(`spark-max-${id}`);
      if (!svgEl || !lineEl || !areaEl) return;
      svgEl.style.color = color;
      const paths = buildSparklinePaths(series, 160, 32, 3);
      if (!paths) {
        lineEl.setAttribute('d', '');
        areaEl.setAttribute('d', '');
        if (minEl) minEl.textContent = '';
        if (maxEl) maxEl.textContent = '';
        return;
      }
      lineEl.setAttribute('d', paths.line);
      areaEl.setAttribute('d', paths.area);
      if (minEl) minEl.textContent = `${this._t('мин')} ${paths.min.toFixed(decimals)}`;
      if (maxEl) maxEl.textContent = `${this._t('макс')} ${paths.max.toFixed(decimals)}`;
    };

    const co2 = numState(this._hass, e.co2);
    const pm25 = numState(this._hass, e.pm25);
    const co2Lvl = LEVELS[co2Level(co2)] || UNKNOWN_LEVEL;
    const pmLvl = LEVELS[pm25Level(pm25)] || UNKNOWN_LEVEL;

    apply('co2', e.co2, co2Lvl.color, 0);
    apply('pm25', e.pm25, pmLvl.color, 1);
  }

  _update() {
    if (!this._hass || !this._config || !this.shadowRoot) return;
    const e = this._config.entities;
    const q = (id) => this.shadowRoot.getElementById(id);

    const co2 = numState(this._hass, e.co2);
    const pm1 = numState(this._hass, e.pm1);
    const pm25 = numState(this._hass, e.pm25);
    const pm4 = numState(this._hass, e.pm4);
    const pm10 = numState(this._hass, e.pm10);
    const aqi = numState(this._hass, e.aqi);
    const temp = numState(this._hass, e.temperature);
    const hum = numState(this._hass, e.humidity);
    const press = pressureValues(this._hass, e.pressure);

    const cLvl = co2Level(co2);
    const aLvl = aqiLevel(aqi);
    const pLvl = pm25Level(pm25);
    const worstIdx = Math.max(cLvl, aLvl >= 0 ? aLvl : pLvl);
    const overall = worstIdx >= 0 ? LEVELS[worstIdx] : UNKNOWN_LEVEL;

    const statusObj = this._hass.states[e.status];
    const isOnline = statusObj ? statusObj.state === 'on' : worstIdx >= 0;

    this.style.setProperty('--vz-accent', overall.color);
    this.style.setProperty('--vz-rgb', overall.rgb);

    const titleEl = q('card-title');
    if (titleEl) titleEl.textContent = this._config.title === 'Качество воздуха' ? this._t(this._config.title) : this._config.title;
    const subEl = q('card-subtitle');
    if (subEl) {
      const subtitle = this._config.subtitle === 'Гостиная · Vozduhan' ? this._t(this._config.subtitle) : this._config.subtitle;
      subEl.textContent = isOnline ? subtitle : `${subtitle} · ${this._t('нет связи')}`;
    }
    const dotEl = q('conn-dot');
    if (dotEl) dotEl.classList.toggle('offline', !isOnline);

    const badgeEl = q('status-badge');
    if (badgeEl) badgeEl.textContent = this._t(overall.label);

    const score = computeComfortScore(co2, aqi, hum);
    const arcEl = q('ring-arc');
    const scoreEl = q('ring-score');
    const arcLen = 216.77; // 270° of 2*pi*46
    if (arcEl) {
      const pct = score !== null ? score / 100 : 0;
      arcEl.setAttribute('stroke-dashoffset', (arcLen * (1 - pct)).toFixed(2));
    }
    if (scoreEl) {
      scoreEl.textContent = score !== null ? String(score) : '—';
    }

    if (this._config.layout === 'compact') {
      const cmCo2 = q('cm-co2');
      const cmPm = q('cm-pm25');
      const cmTh = q('cm-th');
      const cmPr = q('cm-press');
      if (cmCo2) cmCo2.innerHTML = co2 !== null ? `${Math.round(co2)} <small>ppm</small>` : '—';
      if (cmPm) cmPm.innerHTML = pm25 !== null ? `${pm25.toFixed(1)} <small>${this._t('мкг')}</small>` : '—';
      if (cmTh) {
        const tStr = temp !== null ? `${temp.toFixed(1)}°` : '—';
        const hStr = hum !== null ? `${Math.round(hum)}%` : '—';
        cmTh.textContent = `${tStr} · ${hStr}`;
      }
      if (cmPr) {
        cmPr.innerHTML = press
          ? this._config.pressure_unit === 'hPa'
            ? `${Math.round(press.hPa)} <small>${this._t('гПа')}</small>`
            : `${Math.round(press.mmHg)} <small>${this._t('мм')}</small>`
          : '—';
      }
      return;
    }

    // Full mode updates
    const co2Obj = LEVELS[cLvl] || UNKNOWN_LEVEL;
    const pmObj = LEVELS[aLvl >= 0 ? aLvl : pLvl] || UNKNOWN_LEVEL;
    const hMeta = humidityMeta(hum);
    const tMeta = tempMeta(temp);

    const hlEl = q('hero-headline');
    if (hlEl) hlEl.textContent = this._t(overall.headline);

    const subHlEl = q('hero-sub');
    if (subHlEl) {
      const parts = [];
      if (co2 !== null) parts.push(`CO₂ ${Math.round(co2)} ppm`);
      if (aqi !== null) parts.push(`US AQI ${Math.round(aqi)}`);
      if (hum !== null) parts.push(`${this._t('влажность')} ${Math.round(hum)}%`);
      subHlEl.textContent = parts.length ? parts.join(' · ') : this._t('Ожидание телеметрии...');
    }

    const chipsEl = q('hero-chips');
    if (chipsEl) {
      const chips = [
        { dot: co2Obj.color, text: `CO₂: ${this._t(co2Label(cLvl))}` },
        { dot: pmObj.color, text: `${this._t('Пыль')}: ${this._t(pmObj.label)}` },
        { dot: hMeta.color, text: `${this._t('Влажность')}: ${this._t(hMeta.text)}` },
      ];
      chipsEl.innerHTML = chips
        .map(
          (c) =>
            `<span class="vz-chip"><span class="vz-chip-dot" style="background:${c.dot}"></span>${c.text}</span>`
        )
        .join('');
    }

    // CO2 tile
    const valCo2 = q('val-co2');
    const pillCo2 = q('pill-co2');
    const thumbCo2 = q('thumb-co2');
    if (valCo2) valCo2.textContent = co2 !== null ? Math.round(co2).toString() : '—';
    if (pillCo2) {
      pillCo2.textContent = this._t(co2Label(cLvl));
      pillCo2.style.color = co2Obj.color;
      pillCo2.style.background = `rgba(${co2Obj.rgb}, 0.16)`;
    }
    if (thumbCo2) {
      const pos = co2 !== null ? clamp(((co2 - 400) / 1800) * 100, 2, 98) : 0;
      thumbCo2.style.left = `${pos.toFixed(1)}%`;
      thumbCo2.style.borderColor = co2Obj.color;
    }

    // PM2.5 / AQI tile
    const valPm25 = q('val-pm25');
    const pillAqi = q('pill-aqi');
    const thumbPm25 = q('thumb-pm25');
    if (valPm25) valPm25.textContent = pm25 !== null ? pm25.toFixed(1) : '—';
    if (pillAqi) {
      pillAqi.textContent = aqi !== null ? `AQI ${Math.round(aqi)}` : 'AQI —';
      pillAqi.style.color = pmObj.color;
      pillAqi.style.background = `rgba(${pmObj.rgb}, 0.16)`;
    }
    if (thumbPm25) {
      const pos = pm25 !== null ? clamp((pm25 / 65) * 100, 2, 98) : 0;
      thumbPm25.style.left = `${pos.toFixed(1)}%`;
      thumbPm25.style.borderColor = pmObj.color;
    }

    // PM Spectrum
    const maxPm = Math.max(15, pm1 || 0, pm25 || 0, pm4 || 0, pm10 || 0);
    const setPmItem = (valId, barId, v) => {
      const ve = q(valId);
      const be = q(barId);
      if (ve) ve.innerHTML = v !== null ? `${v.toFixed(1)} <small>${this._t('мкг')}</small>` : '—';
      if (be) be.style.width = v !== null ? `${clamp((v / maxPm) * 100, 6, 100).toFixed(0)}%` : '0%';
    };
    setPmItem('val-pm1', 'bar-pm1', pm1);
    setPmItem('val-pm25s', 'bar-pm25s', pm25);
    setPmItem('val-pm4', 'bar-pm4', pm4);
    setPmItem('val-pm10', 'bar-pm10', pm10);

    // Climate Trio
    const valTemp = q('val-temp');
    const hintTemp = q('hint-temp');
    if (valTemp) valTemp.innerHTML = temp !== null ? `${temp.toFixed(1)} <small>°C</small>` : '—';
    if (hintTemp) {
      hintTemp.textContent = this._t(tMeta.text);
      hintTemp.style.color = tMeta.color;
    }

    const valHum = q('val-hum');
    const hintHum = q('hint-hum');
    if (valHum) valHum.innerHTML = hum !== null ? `${hum.toFixed(1)} <small>%</small>` : '—';
    if (hintHum) {
      hintHum.textContent = this._t(hMeta.text);
      hintHum.style.color = hMeta.color;
    }

    const valPress = q('val-press');
    const hintPress = q('hint-press');
    if (valPress && hintPress) {
      if (!press) {
        valPress.textContent = '—';
        hintPress.textContent = '—';
        hintPress.style.color = 'var(--vz-muted)';
      } else if (this._config.pressure_unit === 'hPa') {
        valPress.innerHTML = `${Math.round(press.hPa)} <small>${this._t('гПа')}</small>`;
        hintPress.textContent = `${Math.round(press.mmHg)} ${this._t('мм рт.')}`;
        hintPress.style.color = press.color;
      } else {
        valPress.innerHTML = `${Math.round(press.mmHg)} <small>${this._t('мм')}</small>`;
        hintPress.textContent = `${Math.round(press.hPa)} ${this._t('гПа')}`;
        hintPress.style.color = press.color;
      }
    }

    // Advice
    if (this._config.show_advice) {
      const adv = buildAdvice(co2, pm25, aqi, hum, temp, this._config.language === 'en');
      const advTxt = q('advice-text');
      const advIco = q('advice-ico');
      if (advTxt) advTxt.textContent = adv.text;
      if (advIco) advIco.style.color = adv.tone;
    }

    // Controls
    if (this._config.show_controls) {
      const ledState = this._hass.states[e.led];
      const ledOn = ledState?.state === 'on';
      const rgb = ledState?.attributes?.rgb_color;
      const ledColor = Array.isArray(rgb) && rgb.length === 3 ? `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` : overall.color;
      const btnLedWrap = q('btn-led-wrap');
      const swatch = q('led-swatch');
      const ledLbl = q('led-label');
      if (btnLedWrap) btnLedWrap.classList.toggle('active', ledOn);
      if (swatch) {
        swatch.style.background = ledOn ? ledColor : 'transparent';
        swatch.style.borderColor = ledOn ? 'rgba(255,255,255,0.65)' : 'var(--vz-subtle)';
        swatch.style.boxShadow = ledOn ? `0 0 8px ${ledColor}` : 'none';
      }
      if (ledLbl) ledLbl.textContent = 'LED';

      const autoState = this._hass.states[e.led_auto];
      const autoOn = autoState?.state === 'on';
      const btnAuto = q('btn-auto');
      if (btnAuto) btnAuto.classList.toggle('active', autoOn);

      this._updateCleanButton();
    }

    this._updateSparklines();
  }
}

class VozduhanAirCardEditor extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        label { display: grid; gap: 8px; padding: 12px 0; }
        select { font: inherit; color: inherit; background: var(--card-background-color, white); padding: 8px; }
      </style>
      <label>Language / Язык
        <select><option value="ru">Русский</option><option value="en">English</option></select>
      </label>`;
    this.select = root.querySelector('select');
    this.select.addEventListener('change', () => {
      this.config = { ...this.config, language: this.select.value };
      this.dispatchEvent(new CustomEvent('config-changed', {
        detail: { config: this.config }, bubbles: true, composed: true,
      }));
    });
  }

  setConfig(config) {
    this.config = config;
    this.select.value = config.language === 'en' ? 'en' : 'ru';
  }
}

if (!customElements.get('vozduhan-air-card-editor')) {
  customElements.define('vozduhan-air-card-editor', VozduhanAirCardEditor);
}

if (!customElements.get('vozduhan-air-card')) {
  customElements.define('vozduhan-air-card', VozduhanAirCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'vozduhan-air-card')) {
  window.customCards.push({
    type: 'vozduhan-air-card',
    name: 'Vozduhan · Качество воздуха',
    description: 'Карточка качества воздуха для станции Vozduhan (CO₂, PM1/2.5/4/10, AQI, климат и управление LED).',
    preview: true,
  });
}

console.info(
  `%c VOZDUHAN-AIR-CARD %c v${CARD_VERSION} `,
  'color:#11151d;background:#8bd5ca;font-weight:700;padding:2px 6px;border-radius:6px 0 0 6px',
  'color:#edf2fa;background:#303c50;font-weight:600;padding:2px 6px;border-radius:0 6px 6px 0'
);
