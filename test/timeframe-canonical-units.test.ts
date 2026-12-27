import { describe, it, expect } from 'vitest';
import { parseTimeframe, chartTimeframeOf } from '../src/widget/timeframe';

describe('canonical timeframe preserves D/W/M/Y unit identity', () => {
    it('keeps D, W, M, and Y distinct instead of collapsing to bare minutes', () => {
        expect(parseTimeframe('7D').canonical).toBe('7D');
        expect(parseTimeframe('1W').canonical).toBe('1W');
        expect(parseTimeframe('7D').canonical).not.toBe(parseTimeframe('1W').canonical);

        expect(parseTimeframe('14D').canonical).toBe('14D');
        expect(parseTimeframe('2W').canonical).toBe('2W');
        expect(parseTimeframe('14D').canonical).not.toBe(parseTimeframe('2W').canonical);

        expect(parseTimeframe('21D').canonical).toBe('21D');
        expect(parseTimeframe('3W').canonical).toBe('3W');
        expect(parseTimeframe('21D').canonical).not.toBe(parseTimeframe('3W').canonical);

        expect(parseTimeframe('30D').canonical).toBe('30D');
        expect(parseTimeframe('1M').canonical).toBe('1M');
        expect(parseTimeframe('30D').canonical).not.toBe(parseTimeframe('1M').canonical);

        expect(parseTimeframe('365D').canonical).toBe('365D');
        expect(parseTimeframe('1Y').canonical).toBe('1Y');
    });

    it('preserves bare-minute canonicalization for intraday units', () => {
        expect(parseTimeframe('1').canonical).toBe('1');
        expect(parseTimeframe('15').canonical).toBe('15');
        expect(parseTimeframe('1H').canonical).toBe('60');
        expect(parseTimeframe('4H').canonical).toBe('240');
        expect(parseTimeframe('30S').canonical).toBe('30S');
        expect(parseTimeframe('100T').canonical).toBe('100T');
    });

    it('keeps chartTimeframeOf distinct for single and multi-unit calendar TFs', () => {
        expect(chartTimeframeOf('7D')).toBe('7D');
        expect(chartTimeframeOf('1W')).toBe('W');
        expect(chartTimeframeOf('14D')).toBe('14D');
        expect(chartTimeframeOf('2W')).toBe('2W');
        expect(chartTimeframeOf('30D')).toBe('30D');
        expect(chartTimeframeOf('1M')).toBe('M');
    });
});
