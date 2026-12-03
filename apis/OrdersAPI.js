
export class OrdersAPI {

    constructor(request) {
        this.request = request;
      
    }

    // Get all orders created by the API client
    async getAllOrders() {

        return this.request.get('/orders');
    }

    // Get a single order by ID
    async getOrder(orderId, { invoice } = {}) {

        const params = {};

        if (invoice !== undefined) {
            params.invoice = invoice;
        }

        return this.request.get(
            `/orders/${encodeURIComponent(orderId)}`,
            { params }
        );
    }

     async createOrder({ cartId, customerName, comment }) {

        const data = {
            cartId,
            customerName
        };

        if (comment !== undefined) {
            data.comment = comment;
        }

        return this.request.post('/orders', {
            data
        });
    }

    // Update an existing order
    async updateOrder(orderId, { customerName, comment } = {}) {

        const data = {};

        if (customerName !== undefined) {
            data.customerName = customerName;
        }

        if (comment !== undefined) {
            data.comment = comment;
        }

        return this.request.patch(
            `/orders/${encodeURIComponent(orderId)}`,
            { data }
        );
    }

    // Delete an order
    async deleteOrder(orderId) {

        return this.request.delete(
            `/orders/${encodeURIComponent(orderId)}`
        );
    }

}

