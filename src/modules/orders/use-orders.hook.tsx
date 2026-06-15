import { useState } from 'react';
import type {
  CreateOrderInputBodyDto,
  UpdateOrderInputBodyDto,
  ErrorResponseDto,
  OrderControllerFindAllStatusEnum,
} from '@/sdk/orders/api';
import { OrderService } from './orders.service';

interface FindAllParams {
  accountId?: string;
  patientId?: string;
  healthInsuranceId?: string;
  status?: OrderControllerFindAllStatusEnum;
  page?: string;
  perPage?: string;
}

export function useOrders() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [orders, setOrders] = useState<any>(null);
  const [order, setOrder] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await OrderService.findAll({
        accountId: params?.accountId,
        patientId: params?.patientId,
        healthInsuranceId: params?.healthInsuranceId,
        status: params?.status,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setOrders(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const findById = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await OrderService.findById(id);
      setOrder(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateOrderInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await OrderService.create(data);
      setOrder(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateOrderInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await OrderService.update(id, data);
      setOrder(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await OrderService.remove(id);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    orders,
    order,
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
