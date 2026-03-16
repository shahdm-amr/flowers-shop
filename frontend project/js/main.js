var app={
    data(){
        return{
            bouquets : bouquets,
            cart:[],
            isCartVisible : false,
            cart : [],
            email: '',
            password: ''
        }
    },
    
    methods:{ 
        addToCart(product){
            var checkCart = this.cart.some(function(item){
                return item.product.id == product.id
            })
            if(!checkCart){
                this.cart.push({
                product : product,
                quantity : 1,
            })}else{
                this.cart.find(function(item){
                    return item.product.id == product.id
                }).quantity++
            }
            product.stock--;
        },
        increaseQuantity(item){
            item.quantity++
            item.product.stock--
        },
        decreaseQuantity(item){
            if(item.quantity > 1){
                item.quantity--
                item.product.stock++
            }
        },
        deleteFromCart(item){
            item.product.stock += item.quantity;
            const index = this.cart.findIndex(product => 
                product.product.id === item.product.id)
            if(index !== -1){
                this.cart.splice(index,1)
            }
        },
        getCartTotal(){
            var total = 0
            this.cart.forEach(function(item){
                total += item.quantity * item.product.price
            })
            return total
        },
        login() {
            const form = document.querySelector('#loginModal form');
            if (!form.checkValidity()) {
                form.classList.add('was-validated');
                return;
            }
            const hiddenPassword = '*'.repeat(this.password.length);
            alert(`Email: ${this.email} | Password: ${hiddenPassword}`);
            const modalEl = document.getElementById('loginModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        }
    },
    computed:{
        totalItems(){
            return this.cart.reduce((total,item)=> total + item.quantity ,0)
        }
    },
}
Vue.createApp(app).mount('#app')