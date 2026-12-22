import vm from 'node:vm';
import { getOptionalEnv } from './environment';

describe('getOptionalEnv', () => {
    const originalEnv = process.env;

    afterEach(() => {
        process.env = originalEnv;
    });

    it('returns undefined without throwing when process is not defined (browser-like global)', () => {
        const fnSource = getOptionalEnv.toString();
        const context = vm.createContext({
            converters: {
                boolean: (value: string | undefined) => (value ? value.toLowerCase() === 'true' : undefined),
                string: (value: string | undefined) => value,
            },
        });
        const result = vm.runInContext(`(${fnSource})('SOME_ENV')`, context);
        expect(result).toBeUndefined();
    });

    it('reads string and boolean environment variables when process.env is defined', () => {
        process.env = { ...originalEnv, TEST_STR: 'hello', TEST_BOOL: 'TRUE' };
        expect(getOptionalEnv('TEST_STR')).toBe('hello');
        expect(getOptionalEnv('TEST_BOOL', 'boolean')).toBe(true);
    });
});
