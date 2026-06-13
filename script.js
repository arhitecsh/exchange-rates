class DOM {
    constructor() {

    }
    query(el) {
        return document.querySelector(el)
    }

}

class app {
    constructor() {
        this.dom = new DOM();
        this.firstSelect = this.dom.query('[data-first-select]');
        this.secondSelect = this.dom.query('[data-second-select]');
        this.swapBtn = this.dom.query("[data-swap-btn]")
        this.firstInput = this.dom.query('[data-first-input]');
        this.secondInput = this.dom.query('[data-second-input]');
        this.comparisonInfo = this.dom.query('[data-comparison-info]')
        this.BASE_URL = 'https://v6.exchangerate-api.com/v6/72bb8857e5777e0e9a8f2e80/latest/'

        this.FIRST_DEFAULT_CURRENCY = 'USD'
        this.SECOND_DEFAULT_CURRENCY = 'EUR'
        this.rates = {}

        this.getInitialRates()
        this.bindEvents()
    }
    bindEvents() {
        this.swapBtn.addEventListener('click', () => {
            this.swapRates()
        })
        this.firstSelect.addEventListener('change', () => {
            this.updateInfo()
        })
        this.secondSelect.addEventListener('change', () => {
            this.updateInfo()
        })
        this.firstInput.addEventListener('input', () => {
            this.updateInfo()
        })
    }
    swapRates() {
        const temp = this.firstSelect.value
        this.firstSelect.value = this.secondSelect.value
        this.secondSelect.value = temp
        this.updateInfo()
    }
    updateInfo() {
        const fromCurrency = this.firstSelect.value
        const toCurrency = this.secondSelect.value
        const amount = parseFloat(this.firstInput.value) || 0
      
        const fromRate = this.rates[fromCurrency]
        const toRate = this.rates[toCurrency]
        
        const converted = (amount / fromRate) * toRate

        this.secondInput.value = converted.toFixed(2)
        this.comparisonInfo.textContent = `${this.firstInput.value || '0'} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`
    }
    populateSelects() {
        this.firstSelect.innerHTML = ''
        this.secondSelect.innerHTML = ''
        for (const rate of Object.keys(this.rates)) {
            this.firstSelect.innerHTML += `
            <option value="${rate}" ${rate === this.FIRST_DEFAULT_CURRENCY ? 'selected' : ''}>${rate}</option>
            `
            this.secondSelect.innerHTML += `
            <option value="${rate}" ${rate === this.SECOND_DEFAULT_CURRENCY ? 'selected' : ''}>${rate}</option>
            `
        }
    }
    async getInitialRates() {
        try {
            const response = await fetch(`${this.BASE_URL}${this.FIRST_DEFAULT_CURRENCY}`)
            const data = await response.json()
            this.rates = data.conversion_rates
            this.populateSelects()
            this.firstInput.value = 1
            this.updateInfo()
        } catch (error) {
            console.error('Error fetching initial rates:', error.message);
        }
    }

}
document.addEventListener('DOMContentLoaded', () => {
    new app()
})