import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../../api/products';
import { Product } from '../../types';
import { Header } from '../../components/Header';
import { ProductGrid } from './ProductGrid';
import { Skeleton, Grid } from '@mantine/core';
import { useCart } from '../../hooks/useCart';

export const Catalog: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { cart, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      const startTime = Date.now();
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        const elapsedTime = Date.now() - startTime;
        const minLoadingTime = 500;

        if (elapsedTime < minLoadingTime) {
          await new Promise((resolve) =>
            setTimeout(resolve, minLoadingTime - elapsedTime)
          );
        }

        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          backgroundColor: 'var(--app-background)',
          width: '100%',
          minHeight: '100vh',
        }}
      >
        <Header
          cart={cart}
          updateQuantity={updateQuantity}
          cartItemCount={cart.reduce((total, item) => total + item.quantity, 0)}
          cartTotalPrice={cart.reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
          )}
        />

        <section
          style={{ width: '100%', marginTop: '49px', padding: '0 20px' }}
        >
          <Skeleton height={30} width={100} mb="md" radius="md" />

          <Grid gutter="lg">
            {[...Array(8)].map((_, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                <Skeleton height={300} radius="xl" />
              </Grid.Col>
            ))}
          </Grid>
        </section>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--app-background)', width: '100%' }}>
      <Header
        cart={cart}
        updateQuantity={updateQuantity}
        cartItemCount={cart.reduce((total, item) => total + item.quantity, 0)}
        cartTotalPrice={cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        )}
      />

      <ProductGrid
        products={products}
        addToCart={addToCart}
        updateQuantity={updateQuantity}
      />
    </div>
  );
};
