'use client';

import { Header } from '@/components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  OrderWithItems,
  OrderStatus,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
} from '@/lib/types';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Clock, Package } from 'lucide-react';

const COLUMNS: { id: OrderStatus; title: string; color: string }[] = [
  { id: 'pending', title: 'Pendente', color: 'bg-yellow-50 border-yellow-200' },
  { id: 'production', title: 'Em Produção', color: 'bg-blue-50 border-blue-200' },
  { id: 'printed', title: 'Impresso', color: 'bg-purple-50 border-purple-200' },
  { id: 'finished', title: 'Finalizado', color: 'bg-green-50 border-green-200' },
  { id: 'delivered', title: 'Entregue', color: 'bg-gray-50 border-gray-200' },
];

export default function KanbanPage() {
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(
          `
          *,
          order_items (
            *,
            product:products (*)
          )
        `
        )
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDragEnd(result: DropResult) {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const newStatus = destination.droppableId as OrderStatus;

    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', draggableId);

      if (error) throw error;

      // Update local state
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === draggableId ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  }

  function getOrdersByStatus(status: OrderStatus) {
    return orders.filter((order) => order.status === status);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Kanban"
        subtitle="Gerencie o status dos pedidos com drag-and-drop"
      />

      <div className="p-4 sm:p-6 lg:p-8">
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {COLUMNS.map((column) => {
              const columnOrders = getOrdersByStatus(column.id);

              return (
                <div key={column.id} className="flex flex-col">
                  <div className={`rounded-t-lg p-4 border-2 ${column.color}`}>
                    <h3 className="font-semibold text-gray-900 flex items-center justify-between">
                      {column.title}
                      <span className="text-sm bg-white px-2 py-1 rounded-full">
                        {columnOrders.length}
                      </span>
                    </h3>
                  </div>

                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`flex-1 p-2 space-y-2 min-h-[500px] border-2 border-t-0 rounded-b-lg ${
                          column.color
                        } ${
                          snapshot.isDraggingOver
                            ? 'bg-opacity-50'
                            : 'bg-opacity-20'
                        }`}
                      >
                        {columnOrders.map((order, index) => (
                          <Draggable
                            key={order.id}
                            draggableId={order.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <Card
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`cursor-move hover:shadow-lg transition-shadow ${
                                  snapshot.isDragging ? 'shadow-2xl rotate-2' : ''
                                }`}
                              >
                                <CardContent className="p-4">
                                  <div className="space-y-2">
                                    <div className="flex items-start justify-between">
                                      <h4 className="font-semibold text-sm text-gray-900">
                                        {order.customer_name}
                                      </h4>
                                      <Badge
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        #{order.id.slice(0, 8)}
                                      </Badge>
                                    </div>

                                    {order.customer_phone && (
                                      <p className="text-xs text-gray-500">
                                        {order.customer_phone}
                                      </p>
                                    )}

                                    <div className="space-y-1">
                                      {order.order_items.slice(0, 2).map((item) => (
                                        <div
                                          key={item.id}
                                          className="flex items-center gap-2 text-xs text-gray-600"
                                        >
                                          <Package className="h-3 w-3" />
                                          <span className="truncate">
                                            {item.product?.name} ({item.quantity}x)
                                          </span>
                                        </div>
                                      ))}
                                      {order.order_items.length > 2 && (
                                        <p className="text-xs text-gray-400">
                                          +{order.order_items.length - 2} mais
                                        </p>
                                      )}
                                    </div>

                                    <div className="pt-2 border-t border-gray-200">
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-purple-600">
                                          R$ {Number(order.total_amount).toFixed(2)}
                                        </span>
                                        {order.deadline && (
                                          <div className="flex items-center gap-1 text-xs text-gray-500">
                                            <Clock className="h-3 w-3" />
                                            {format(
                                              new Date(order.deadline),
                                              'dd/MM',
                                              { locale: ptBR }
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    {order.notes && (
                                      <p className="text-xs text-gray-500 line-clamp-2 pt-2 border-t border-gray-100">
                                        {order.notes}
                                      </p>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}

                        {columnOrders.length === 0 && (
                          <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                            Arraste pedidos aqui
                          </div>
                        )}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}

// Made with Bob
