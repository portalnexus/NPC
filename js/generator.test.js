import { describe, it, expect, vi, afterEach } from 'vitest';
import { rollDice, getRandomAttribute } from './generator.js';

describe('generator.js - Random Generation Functions', () => {
    afterEach(() => {
        // Restaura o mock original após cada teste
        vi.restoreAllMocks();
    });

    describe('rollDice', () => {
        it('should return 1 when Math.random returns 0', () => {
            vi.spyOn(Math, 'random').mockReturnValue(0);
            expect(rollDice(6)).toBe(1);
        });

        it('should return the maximum value when Math.random returns close to 1', () => {
            vi.spyOn(Math, 'random').mockReturnValue(0.999999999);
            expect(rollDice(20)).toBe(20);
        });

        it('should return the correct middle value based on Math.random', () => {
            vi.spyOn(Math, 'random').mockReturnValue(0.5); // 0.5 * 10 = 5.0 -> Math.floor = 5 -> + 1 = 6
            expect(rollDice(10)).toBe(6);
        });
    });

    describe('getRandomAttribute', () => {
        it('should return null for an empty array or undefined', () => {
            expect(getRandomAttribute([])).toBeNull();
            expect(getRandomAttribute(undefined)).toBeNull();
            expect(getRandomAttribute(null)).toBeNull();
        });

        it('should return the first element when Math.random returns 0', () => {
            const array = ['a', 'b', 'c'];
            vi.spyOn(Math, 'random').mockReturnValue(0);
            expect(getRandomAttribute(array)).toBe('a');
        });

        it('should return the last element when Math.random returns close to 1', () => {
            const array = ['x', 'y', 'z'];
            vi.spyOn(Math, 'random').mockReturnValue(0.999999999);
            expect(getRandomAttribute(array)).toBe('z');
        });
    });
});
