// Local Home Assistant adapter for the public demo.
(() => {
  let card = document.querySelector('vozduhan-air-card');
  const output = document.querySelector('output');
  const language = document.querySelector('#language');
  const scenario = document.querySelector('#scenario');
  const layout = document.querySelector('#layout');
  const scenarios = {
    fresh: { co2: 640, pm25: 4.5, aqi: 25, humidity: 43 },
    stuffy: { co2: 1780, pm25: 5.2, aqi: 29, humidity: 52 },
    dusty: { co2: 680, pm25: 64, aqi: 157, humidity: 38 },
  };
  const labels = {
    en: ['Beta project. Interactive demo with simulated readings and history. Buttons affect only this browser preview. For illustration only; do not use it to assess actual air quality.', 'Scenario', 'Layout', 'Fresh air', 'High CO₂', 'High PM2.5', 'Full', 'Compact', 'Install this card', 'Demo fan cleaning started.'],
    ru: ['Проект в бета-версии. Интерактивный пример со смоделированными показаниями и историей. Кнопки действуют только в этом окне. Эти данные предназначены для демонстрации и не подходят для оценки реального качества воздуха.', 'Сценарий', 'Вид', 'Свежий воздух', 'Высокий CO₂', 'Высокий PM2.5', 'Полный', 'Компактный', 'Установка карточки', 'В демо запущена очистка вентилятора.'],
  };
  const units = { co2: 'ppm', pm1: 'µg/m³', pm25: 'µg/m³', pm4: 'µg/m³', pm10: 'µg/m³', temperature: '°C', humidity: '%', pressure: 'mmHg' };
  const entities = {};
  const states = {};
  function setValue(key, value) {
    const id = 'demo.' + key;
    entities[key] = id;
    states[id] = { entity_id: id, state: String(value), attributes: { unit_of_measurement: units[key] || '' } };
  }
  const adapter = {
    states,
    async callApi() {
      return ['co2', 'pm25', 'temperature', 'humidity'].map(key =>
        Array.from({ length: 25 }, (_, i) => ({
          entity_id: entities[key],
          last_changed: new Date(Date.now() - (24 - i) * 3600000).toISOString(),
          state: String(Number(states[entities[key]].state) * (1 + 0.07 * Math.sin(i * Math.PI / 6))),
        }))
      );
    },
    callService(domain, service, { entity_id }) {
      if (service === 'toggle') {
        states[entity_id].state = states[entity_id].state === 'on' ? 'off' : 'on';
        card.hass = adapter;
      } else if (service === 'press') {
        output.textContent = labels[language.value][9];
      }
    },
  };
  function render() {
    const [notice, scenarioLabel, layoutLabel, fresh, stuffy, dusty, full, compact, guide] = labels[language.value];
    document.documentElement.lang = language.value;
    document.querySelector('#notice').textContent = notice;
    document.querySelector('#scenario-label').textContent = scenarioLabel;
    document.querySelector('#layout-label').textContent = layoutLabel;
    document.querySelector('#guide').textContent = guide;
    [fresh, stuffy, dusty].forEach((label, i) => scenario.options[i].textContent = label);
    [full, compact].forEach((label, i) => layout.options[i].textContent = label);
    output.textContent = '';
    const sample = scenarios[scenario.value];
    const readings = { ...sample, temperature: 22.4, pressure: 752, pm1: sample.pm25 * 0.8, pm4: sample.pm25 + 0.4, pm10: sample.pm25 + 0.8 };
    Object.entries(readings).forEach(([key, value]) => setValue(key, value));
    // A fresh instance requests history for the newly selected scenario.
    const next = document.createElement('vozduhan-air-card');
    card.replaceWith(next);
    card = next;
    card.setConfig({ language: language.value, subtitle: 'Demo · Vozduhan', layout: layout.value, entities });
    card.hass = adapter;
  }
  setValue('status', 'on');
  setValue('led', 'on');
  setValue('led_auto', 'on');
  document.addEventListener('hass-more-info', event => {
    const state = states[event.detail.entityId];
    if (state) output.textContent = state.entity_id + ' · ' + state.state + ' ' + state.attributes.unit_of_measurement;
  });
  document.querySelector('form').addEventListener('change', render);
  render();
})();
