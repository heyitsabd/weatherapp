/**
 * @format
 */

import {weatherInfo} from '../src/utils/weather';

test('maps WMO weather codes to readable conditions', () => {
  expect(weatherInfo(0).label).toBe('Clear sky');
  expect(weatherInfo(61).label).toBe('Rain');
  expect(weatherInfo(95).label).toBe('Thunderstorm');
});
