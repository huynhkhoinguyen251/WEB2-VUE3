// *** Code challenge for lesson9 - Huynh Khoi Nguyen GCS 230231
app.component('product-details', {
    props: {
        details: {
            type: Array,
            required: true
        }
    },
    template:
    /*html*/
    `
    <ul>
        <li v-for="detail in details">{{ detail }}</li>
    </ul>
    `
})
// ***