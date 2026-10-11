/**
 * Spec Filter Manager
 * Handles filtering product listings to items with AudioSpecs entries.
 */
class SpecFilterManager {
  constructor() {
    this.enabled = false;
    this.currentLanguage = window.siteLanguage || 'ja';
    this.strings = window.specFilterStrings || {};

    this.init();
  }

  init() {
    if (!window.location.pathname.includes('/products/')) {
      return;
    }

    this.buildSpecFilter();
    this.bindEvents();
    this.loadStateFromURL();
  }

  buildSpecFilter() {
    const filterSection = document.getElementById('spec-filter-section');
    if (!filterSection) return;

    const labels = this.getLabels();
    filterSection.innerHTML = `
      <div class="spec-filter-content">
        <span class="spec-filter-title">${labels.filterTitle}</span>
        <label class="spec-filter-checkbox" for="spec-filter-checkbox">
          <input type="checkbox" id="spec-filter-checkbox">
          <span>${labels.audiospecsAvailable}</span>
        </label>
      </div>
    `;
  }

  getLabels() {
    return {
      filterTitle: this.strings.filterTitle || 'Specs',
      audiospecsAvailable: this.strings.audiospecsAvailable || 'Frieve - AudioSpecs listed'
    };
  }

  bindEvents() {
    const checkbox = document.getElementById('spec-filter-checkbox');
    if (!checkbox) return;

    checkbox.addEventListener('change', () => {
      this.enabled = checkbox.checked;
      this.updateURL();
      if (window.infiniteScrollManager) {
        window.infiniteScrollManager.handleSpecFilterChange();
      }
    });

    if (this.boundPopStateHandler) {
      window.removeEventListener('popstate', this.boundPopStateHandler);
    }
    this.boundPopStateHandler = () => this.loadStateFromURL();
    window.addEventListener('popstate', this.boundPopStateHandler);
  }

  updateURL() {
    const url = new URL(window.location);
    if (this.enabled) {
      url.searchParams.set('specs', '1');
    } else {
      url.searchParams.delete('specs');
    }
    history.replaceState({}, '', url.toString());
  }

  loadStateFromURL() {
    const url = new URL(window.location);
    this.enabled = url.searchParams.get('specs') === '1';

    const checkbox = document.getElementById('spec-filter-checkbox');
    if (checkbox) {
      checkbox.checked = this.enabled;
    }

    if (window.infiniteScrollManager && this.enabled) {
      window.infiniteScrollManager.handleSpecFilterChange();
    }
  }

  hasActiveFilters() {
    return this.enabled;
  }

  getFilterState() {
    return this.enabled;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.specFilter = new SpecFilterManager();
});
