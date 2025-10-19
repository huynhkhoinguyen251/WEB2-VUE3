const app = Vue.createApp({
    data: function() {
        return {
            cart: [],
            premium: true
        }
    },
    methods: {
        updateCart(id) {
            this.cart.push(id)
        },
        
        // *** Code challenge for lesson10
        removeCart(id) {
        const index = this.cart.indexOf(id)
        if (index > -1) {
            this.cart.splice(index, 1)
        }
        }
    }
})