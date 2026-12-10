/**
 * @module
 * The record-route registry: answers a registered link type and nothing else, adds every
 * registration to the ones before it, and refuses a type two modules both register. The module's
 * own `setup` registers the account page.
 */
import { describe, expect, it } from 'vitest';
import tasksModule from '../module';
import { recordRouteOf, registerRecordRoutes } from '../record-routes';

describe('the record-route registry', () => {
    it('answers a registered link type and nothing else, prototype names included', () => {
        registerRecordRoutes({ thing: 'ThingTarget' });

        expect(recordRouteOf('thing')).toBe('ThingTarget');
        expect(recordRouteOf('unheard-of')).toBeUndefined();
        expect(recordRouteOf('toString')).toBeUndefined();
    });

    it('keeps what an earlier module registered when another registers', () => {
        registerRecordRoutes({ first: 'FirstTarget' });
        registerRecordRoutes({ second: 'SecondTarget' });

        expect(recordRouteOf('first')).toBe('FirstTarget');
        expect(recordRouteOf('second')).toBe('SecondTarget');
    });

    it('refuses a link type two modules both register, naming it, and keeps the first', () => {
        registerRecordRoutes({ dup: 'FirstTarget' });

        expect(() => registerRecordRoutes({ dup: 'SecondTarget' })).toThrow(
            'Record link type "dup" is declared by more than one module.'
        );
        expect(recordRouteOf('dup')).toBe('FirstTarget');
    });

    it('registers the account page when the module sets up', () => {
        tasksModule.setup();

        expect(recordRouteOf('user')).toBe('UserTarget');
    });
});
