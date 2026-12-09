/**
 * `ShopAccessibilityStatement` — the shop's item in the Terms page's red box: the accessibility
 * statement the operator must write, with the lines it must cover and the exemption, in each language.
 */
import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import ShopAccessibilityStatement from '../components/ShopAccessibilityStatement.vue';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';

wireModulesIntoCore();

describe('ShopAccessibilityStatement', () => {
    it.each(['en', 'it'])(
        'states the accessibility statement and the exemption in %s',
        (locale) => {
            return loadLocale(locale).then(() => {
                i18n.global.locale.value = locale;
                const section = mount(ShopAccessibilityStatement, {
                    global: { plugins: [vuetify, i18n] }
                }).get('[data-test="terms-accessibility"]');

                expect(section.findAll('li').length).toBeGreaterThan(0);
                expect(section.text()).toContain(i18n.global.t('terms-accessibility.exemption'));
            });
        }
    );
});
