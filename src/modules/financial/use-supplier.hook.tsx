import { useState } from 'react';
import type {
  CreateSupplierInputBodyDto,
  UpdateSupplierInputBodyDto,
  FindAllSupplierOutputDto,
  FindOneSupplierOutputDto,
  ErrorResponseDto,
} from '@/sdk/financial/api';
import { SupplierService } from './supplier.service';

interface FindAllParams {
  accountId?: string;
  name?: string;
  page?: string;
  perPage?: string;
}

export function useSupplier() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [suppliers, setSuppliers] = useState<FindAllSupplierOutputDto | null>(
    null,
  );
  const [supplier, setSupplier] = useState<FindOneSupplierOutputDto | null>(
    null,
  );

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await SupplierService.findAll({
        accountId: params?.accountId,
        name: params?.name,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setSuppliers(result);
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
      const result = await SupplierService.findById(id);
      setSupplier(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateSupplierInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await SupplierService.create(data);
      setSupplier(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateSupplierInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await SupplierService.update(id, data);
      setSupplier(result);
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
      const result = await SupplierService.remove(id);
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
    suppliers,
    supplier,
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
