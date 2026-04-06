var CartCount = Class.create();
CartCount.prototype = {
    initialize: function() {
    },
    getCartItemCount: function () {
        var count = 0;

        // Get current user's active cart
        var cartGR = new GlideRecord('sc_cart');
        cartGR.addQuery('user', gs.getUserID());
        cartGR.addQuery('active', true);
        cartGR.orderByDesc('sys_created_on');
        cartGR.setLimit(1);
        cartGR.query();

        if (cartGR.next()) {
            var itemGR = new GlideRecord('sc_cart_item');
            itemGR.addQuery('cart', cartGR.sys_id);
            itemGR.query();
            count = itemGR.getRowCount();
        }

        return count;
    },
    type: 'CartCount'
};