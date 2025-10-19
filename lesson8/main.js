const app = Vue.createApp({
    data: function() {
        return {
            cart: 0,
            product: 'Socks',
            brand: 'Vue Mastery',
            description: 'These are the best socks for you right now!',
            selectedVariant: 0,
            url: 'https://www.facebook.com',
            onSale: true,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                { id: 2234, color: 'green', image: 'assets/images/socks_green.jpg', quantity: 50 },
                { id: 2235, color: 'blue', image: 'assets/images/socks_blue.jpg', quantity: 0 },
            ],
            sizes: ['S', 'M', 'L', 'XL', '2XL']
        }
    },
    methods: {
        addToCart() {
            this.cart +=1
        },
        updateVariant(index) {
            this.selectedVariant = index
        },
        removeCart() {
            this.cart -=1
        }
    },
    computed: {
        title() {
            return this.brand + ' ' + this.product
        },
        image() {
            return this.variants[this.selectedVariant].image
        },
        inStock() {
            return this.variants[this.selectedVariant].quantity
        },

        // *** Code challge for lesson 8
        saleNoti() {
            if (this.onSale) {
                return this.brand + ' ' + this.product + ' ' + 'is on Sale!'
            }
            return this.brand + ' ' + this.product + ' ' + 'is not on Sale'
        }
        // ***
    
    }
})