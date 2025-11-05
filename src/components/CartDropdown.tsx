import React from 'react';
import {Button, Divider, Group, Image, Stack, Text} from '@mantine/core';
import {IconMinus, IconMoodSad, IconPlus, IconTrash,} from '@tabler/icons-react';
import {CartItem} from '../types';

interface CartDropdownProps {
  cart: CartItem[];
  updateQuantity: (productId: number, quantity: number) => void;
  total: number;
}

export const CartDropdown: React.FC<CartDropdownProps> = ({
  cart,
  updateQuantity,
  total,
}) => {
  const removeFromCart = (productId: number) => {
    updateQuantity(productId, 0);
  };

  return (
    <Stack gap="md" style={{ maxWidth: '100%', minWidth: 300 }}>
      {cart.length === 0 ? (
        <Stack align="center" gap="xs">
          <IconMoodSad size={60} color="gray" />
          <Text ta="center">Your cart is empty!</Text>
        </Stack>
      ) : (
        <>
          {cart.map((item, index) => {
            const [name, weight] = item.product.name.split(' - ');

            return (
              <React.Fragment key={item.product.id}>
                <Group gap="sm">
                  <Image
                    style={{ flex: 1 }}
                    src={item.product.image}
                    width={60}
                    height={60}
                    fit="contain"
                    radius="sm"
                  />

                  <Stack gap="xs" style={{ flex: 4 }}>
                    <Text size="sm" fw={600}>
                      {name}{' '}
                      <Text component="span" size="sm" color="dimmed">
                        {weight}
                      </Text>
                    </Text>

                    <Text size="sm" fw={600}>
                      ${item.product.price}
                    </Text>
                  </Stack>

                  <Group gap={4} align="center">
                    <Button
                      variant="subtle"
                      size="xs"
                      p={2}
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      color="gray"
                    >
                      <IconMinus size={14} />
                    </Button>

                    <Text
                      size="sm"
                      fw={500}
                      style={{ minWidth: '20px', align: 'center' }}
                    >
                      {item.quantity}
                    </Text>

                    <Button
                      variant="subtle"
                      size="xs"
                      p={2}
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      color="green"
                    >
                      <IconPlus size={14} />
                    </Button>

                    <Button
                      variant="subtle"
                      color="red"
                      size="xs"
                      p={2}
                      onClick={() => removeFromCart(item.product.id)}
                      title="Remove from cart"
                    >
                      <IconTrash size={20} />
                    </Button>
                  </Group>
                </Group>

                {index < cart.length - 1 && <Divider my="sm" color="gray.3" />}
              </React.Fragment>
            );
          })}

          <Divider my="sm" color="gray.3" />

          <Group style={{ width: '100%', justifyContent: 'space-between' }}>
            <Text fw={700} size="lg">
              Total
            </Text>
            <Text fw={700} size="lg">
              ${total.toFixed(2)}{' '}
            </Text>
          </Group>
        </>
      )}
    </Stack>
  );
};
