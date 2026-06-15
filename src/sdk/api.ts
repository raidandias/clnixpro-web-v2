import {
  APIAuthApi,
  APISignupApi,
  APIUserResetPasswordApi,
} from '../sdk/auth/api';
import { APIFileApi } from './files';
import { APIHealthInsuranceApi } from './health-insurances';
import {
  APIItemApi,
  APIItemCatalogExamApi,
  APIItemCatalogProductApi,
  APIItemCatalogServiceApi,
  APIItemHealthInsuranceApi,
} from './health-items';
import { APIProfessionalApi, APIProfessionalItemsApi } from './professionals';
import { APIPatientApi } from './health-patient';
import { APIScheduleApi } from './schedule';
import apiInterceptorInstance from './interceptor';
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;

const authAPI = new APIAuthApi(undefined, apiUrl, apiInterceptorInstance);

const signupAPI = new APISignupApi(undefined, apiUrl, apiInterceptorInstance);

const resetPasswordAPI = new APIUserResetPasswordApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const fileAPI = new APIFileApi(undefined, apiUrl, apiInterceptorInstance);

const healthInsurenceAPI = new APIHealthInsuranceApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const healthItemAPI = new APIItemApi(undefined, apiUrl, apiInterceptorInstance);

const healthItemProductApi = new APIItemCatalogProductApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const healthItemProductInsuranceApi = new APIItemHealthInsuranceApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const healthItemExamApi = new APIItemCatalogExamApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const healthItemExamInsuranceApi = new APIItemHealthInsuranceApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const ItemAPI = new APIItemApi(undefined, apiUrl, apiInterceptorInstance);

const ItemCatalogProductApi = new APIItemCatalogProductApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const ItemCatalogExamApi = new APIItemCatalogExamApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const ItemCatalogServiceApi = new APIItemCatalogServiceApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const ItemHealthInsuranceApi = new APIItemHealthInsuranceApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const HealthInsuranceApi = new APIHealthInsuranceApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const ProfessionalApi = new APIProfessionalApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const ProfessionalItemApi = new APIProfessionalItemsApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

const patientAPI = new APIPatientApi(undefined, apiUrl, apiInterceptorInstance);

const scheduleAPI = new APIScheduleApi(undefined, apiUrl, apiInterceptorInstance);

export {
  authAPI,
  signupAPI,
  resetPasswordAPI,
  fileAPI,
  healthInsurenceAPI,
  healthItemAPI,
  healthItemProductApi,
  healthItemProductInsuranceApi,
  healthItemExamApi,
  healthItemExamInsuranceApi,
  //novos
  ItemAPI,
  ItemCatalogProductApi,
  ItemCatalogExamApi,
  ItemCatalogServiceApi,
  ItemHealthInsuranceApi,
  HealthInsuranceApi,
  ProfessionalApi,
  ProfessionalItemApi,
  patientAPI,
  scheduleAPI,
};
