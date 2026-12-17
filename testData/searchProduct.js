class searchProductPage{
    static products = {
        card : "[data-component-type='s-search-result']",
        titleLink: "a[data-cy='title-recipe']"
    }

    static details = {
        ratings: {
            stars:"[data-cy = 'reviews-block']",
              count: {
                role: 'link',
                name: 'ratings',
        }
    },
       cart:{
            addbtn: {
                role: 'button',
                name : 'Add to Cart',
            },
            count : "#nav-cart-count"
       } 
}
}

module.exports = {searchProductPage};