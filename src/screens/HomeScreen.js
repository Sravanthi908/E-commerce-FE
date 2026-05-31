import React, { useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'

import Product from '../components/Product'
import Loader from '../components/Loader'
import Message from '../components/Message'

import { listProducts } from '../actions/productActions'

function HomeScreen() {

    const dispatch = useDispatch()

    // productList comes from redux store
    const productList = useSelector(state => state.productList)

    const { error, loading, products } = productList

    // Load products when component loads
    useEffect(() => {
        dispatch(listProducts())
    }, [dispatch])

    return (
        <div>

            <h1 className="text-center py-3">
                Latest Products
            </h1>

            {loading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>
                    {error}
                </Message>
            ) : (
                <Row>
                    {products.map(product => (
                        <Col
                            key={product._id}
                            sm={12}
                            md={6}
                            lg={3}
                        >
                            <Product product={product} />
                        </Col>
                    ))}
                </Row>
            )}

        </div>
    )
}

export default HomeScreen