import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Select from '@/components/elements/form/select/Select';
import Button from '@/components/elements/base/button/Button';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';

import BillsList from '@/components/pages/bills/BillsList';
import BillsGrid from '@/components/pages/bills/BillsGrid';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import { fileAPI, healthInsurenceAPI } from '@/sdk/api';
import type { FindAllHealthInsuranceOutputDto, FindOneHealthInsuranceOutputDto, FindOneHealthInsuranceOutputDtoTypeReturnEnum } from '@/sdk/health-insurances';
import { normalizeUrl } from '@/utils/normalizeUrl';
import HealthInsuranceList from '@/components/pages/health-insurance/HealthInsuranceList';

const GRID = 'grid-view';
const LIST = 'list-view';

const HealthInsuranceListPage = () => {
  const [view, setView] = useState(LIST);
  const [dados, setDados] = useState<FindOneHealthInsuranceOutputDto[]>([]);
  const [isLoadingPage, setIsLoadingPage] = useState(false);

  const searchFile = async (path: string) => {
    try {
      const file = await fileAPI.fileControllerFindOne(path, {
        responseType: 'blob',
      });

      return file.data as Blob;
    } catch (error) {
      console.error('Erro ao buscar arquivo:', error);
      throw error;
    }
  };

  const generateURL = async (data: Blob): Promise<string> => {
    const urlLocal = URL.createObjectURL(data as Blob) as string;
    return normalizeUrl(urlLocal);
  }

  const healthInsuranceFindAll = async (params: { [key: string]: string | undefined }) => {
    setIsLoadingPage(true);
    try {
      const filteredParams: { [key: string]: string } = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v !== undefined)
      ) as { [key: string]: string };

      const healthInsurance = await healthInsurenceAPI.healthInsuranceControllerFindAll(
        filteredParams.page,
        filteredParams.perPage,
        filteredParams.id,
        filteredParams.accountId,
        filteredParams.name,
        filteredParams.flagCoperate,
        filteredParams.costPrice,
        filteredParams.dateOfBirthday,
        filteredParams.pathDocument,
        filteredParams.pathLogo,
        filteredParams.typeReturn as FindOneHealthInsuranceOutputDtoTypeReturnEnum,
        filteredParams.createdAt,
        filteredParams.updatedAt,
      );

      const response = healthInsurance.data.data;

      if (response && Array.isArray(response)) {
        // Para cada seguro de saúde, buscamos a logo e a transformamos em Blob
        const updatedResponse = await Promise.all(
          response.map(async (item) => {

            if (item.pathLogo) {
              try {
                const imageBlob = await searchFile(item.pathLogo);
                item.pathLogo = await generateURL(imageBlob);
              } catch (error) {
                item.pathLogo = '/img/avatars/placeholder-file.png';
              }
            } else {
              item.pathLogo = '/img/avatars/placeholder-file.png';
            }
            return item;
          })
        );
        setDados(updatedResponse);
      }
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    } finally {
      setIsLoadingPage(false);
    }
  };

  useEffect(() => {
    const params = {
      page: '1',
      perPage: '10',
    };

    healthInsuranceFindAll(params);
  }, []);

  return (
    <Layout title="Todos os Convênios" color="muted">
      <main id="bills-list-wrapper">
        <div className="mb-6 flex flex-col items-start justify-between md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Todos os Convênios
            </h2>
          </div>
          <div className="flex w-full items-center justify-between md:w-auto md:justify-end">
            <div className="flex items-center justify-end gap-2 pe-4 md:ps-4">
              <Tooltip content="Ver em formato de lista" position="top">
                <button
                  onClick={() => setView(LIST)}
                  className="group mask mask-blob flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:bg-muted-200 dark:hover:bg-muted-800"
                >
                  <Icon
                    icon="mingcute:columns-3-fill"
                    className={`h-5 w-5 rotate-90 ${view === LIST
                      ? 'text-muted-500 dark:text-muted-100'
                      : 'text-muted-300 group-hover:text-muted-500 dark:text-muted-600 dark:group-hover:text-muted-100'
                      }`}
                  />
                </button>
              </Tooltip>
              <Tooltip content="Ver em formato de grade" position="top">
                <button
                  onClick={() => setView(GRID)}
                  className="group mask mask-blob flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:bg-muted-200 dark:hover:bg-muted-800"
                >
                  <Icon
                    icon="mingcute:grid-fill"
                    className={`h-5 w-5 ${view === GRID
                      ? 'text-muted-500 dark:text-muted-100'
                      : 'text-muted-300 group-hover:text-muted-500 dark:text-muted-600 dark:group-hover:text-muted-100'
                      }`}
                  />
                </button>
              </Tooltip>
            </div>
            <ButtonLink
              href="/health-insurance/save/"
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Convênio</span>
            </ButtonLink>
          </div>
        </div>
        {view === GRID && <BillsGrid />}

        {view === LIST && <HealthInsuranceList datas={dados} />}
      </main>
    </Layout>
  );
};

export default HealthInsuranceListPage;
