import { queryOptions } from '@tanstack/react-query';
import API from '../api/apiConfig';
import { getAPI } from '../utils/http';

export const getUsers = () =>
  queryOptions({
    queryKey: ['users'],
    queryFn: () => getAPI('/users'),
  });

export const getProducts = () =>
  queryOptions({
    queryKey: ['product'],
    queryFn: () => getAPI('/users/product'),
  });
