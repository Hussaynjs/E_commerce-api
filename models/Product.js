const mongoose = require('mongoose')


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, 'please provide a name'],
        maxlength: [100, 'should not be more than 100 characters']
    },
    price: {
        type: Number,
        required: [true, 'please provide a price'],
        default: 0
    },
    description:{ 
       type:  String,
       required: [true, 'please provide a description'],
        maxlength: [1000, 'should not be more than 1000 characters']
    },
    image: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        required: [true, 'please provide product category'],
        enum: ['office', 'kitchen', 'bedroom']
    },
    company: {
        type: String,
        required: [true, 'please provide product company'],
        enum: {
            values: ['ikea', 'liddy', 'marcos'],
            message: '{Value} is not supported'
        }
    },
    colors: {
        type: [String],
        required: [true, 'please provide a product color']
    },
    featured: {
        type: Boolean,
        default: false
    },
    freeShipping: {
        type: Boolean,
        default: false
    },
    inventory: {
        type: Number,
        required: true,
        default: 15
    },
    averageRating: {
        type: Number,
        default: 0
    },
    numOfReviews: {
      type: Number,
      default: 0,
    },
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {timestamps: true, toJSON: {virtuals: true}, toObject: {virtuals: true}})

productSchema.virtual('reviews', {
    ref: 'Review',
    localField: '_id',
    foreignField: 'product',
    justOne: false
})

productSchema.pre('remove', async function(next){
    await this.model('Review').deleteMany({product: this._id})
    next()
})


module.exports = mongoose.model('Product', productSchema)