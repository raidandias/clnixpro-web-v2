import { useRouter } from 'next/router';
import { Toaster } from 'react-hot-toast';
import React, { useEffect, useState, useCallback } from 'react';
import { Icon } from "@iconify/react";
import Input from "@/components/elements/form/input/Input";
import debounce from 'lodash/debounce';

import Layout from '@/layouts/Default';
import 'react-loading-skeleton/dist/skeleton.css';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import ProfessionalForm from '@/modules/professional/components/form/professional-form';
import { CalendarBig } from '@/components/elements/base/calendar-big/CalendarBig';
import RadioHeadless from "@/components/elements/form/radio/RadioHeadless";
import Card from "@/components/elements/base/card/Card";
import Link from 'next/link';
import { useProfessional } from '@/modules/professional/use-professional.hook';

const HealthScheduleHome = () => {
  const router = useRouter();
  const { id } = router.query;
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);
  const [activeDoctor, setActiveDoctor] = useState<string>('1');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { professionals, loading, findAll } = useProfessional();

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((term: string) => {
      findAll({
        perPage: "5",
        userName: term,
      });
    }, 500),
    []
  );

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  useEffect(() => {
    findAll({ perPage: "5" });
  }, []);

  const initialFormData = {
    id: null as string | null,
    name: '',
    email: '',
    ocupation: '',
  };

  const [formData, setFormData] = useState(initialFormData);

  if (isLoadingPage) {
    return (
      <Layout title="Carregando informações" color="muted">
        <main className="mx-auto max-w-7xl flex items-center justify-center">
          <div className="pt-8 text-center">
            <h1 className="mx-auto mb-4 text-base text-muted-400">
              Estamos carregando as informações
            </h1>
            <div className="md:col-span-10 sm:col-span-4 ltablet:col-span-4">
              <div role="status" className="flex animate-pulse">
                <div className="ml-4 mt-2 w-full">
                  <h3 className="h-3 bg-gray-300 rounded-full w-[620px] mb-4"></h3>
                  <p className="h-2 bg-gray-300 rounded-full w-[620px] mb-2.5"></p>
                  <p className="h-2 bg-gray-300 rounded-full w-[620px] mb-2.5"></p>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
                <div role="status" className="flex animate-pulse">
                  <div className="ml-4 mt-2 w-full">
                    <h3 className="h-3 bg-gray-300 rounded-full w-[620px] mb-4"></h3>
                    <p className="h-2 bg-gray-300 rounded-full w-[620px] mb-2.5"></p>
                    <p className="h-2 bg-gray-300 rounded-full w-[620px] mb-2.5"></p>
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
                <div role="status" className="flex animate-pulse">
                  <div className="ml-4 mt-2 w-full">
                    <h3 className="h-3 bg-gray-300 rounded-full w-[620px] mb-4"></h3>
                    <p className="h-2 bg-gray-300 rounded-full w-[620px] mb-2.5"></p>
                    <p className="h-2 bg-gray-300 rounded-full w-[620px] mb-2.5"></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const handleSuccess = () => {
    router.push('/health-schedule/home');
  };

  return (
    <Layout
      title={id && formData.name ? formData.name : 'Novo Profissional'}
      color="muted"
    >
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light leading-[1.125] text-muted-800 dark:text-muted-100">
              Gerenciar Agendamentos
            </h2>
          </div>
          <div>
            <ButtonLink href="/health-schedule/home" color="muted">
              Novo Agendamento
            </ButtonLink>
          </div>
        </div>

        <div className='grid grid-cols-12 gap-4'>
          <div className='col-span-3'>
            <form className="mx-auto w-full">
              <fieldset className="w-full space-y-2">
                <Input
                  label="Buscar médico"
                  placeholder="Nome ou especialidade"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  icon="ph:magnifying-glass-duotone"
                />
                <div className="grid grid-cols-12 md:grid-cols-1 gap-4">
                  {professionals?.data?.map((doctor: any) => (
                    <RadioHeadless
                      key={doctor.id}
                      name="radio_custom"
                      checked={activeDoctor === doctor.id}
                      onChange={() => setActiveDoctor(doctor.id)}
                    >
                      <Card
                        shape="curved"
                        className="relative border-2 p-3 peer-checked:!border-success-500 peer-checked:!bg-success-500/10 peer-checked:[&>span]:!opacity-100"
                      >
                        <div className="flex items-center">
                          <img src={doctor.user.photo || "/img/avatars/15.svg"} alt={doctor.user.name} className="w-12 h-12 rounded-full mr-3" />
                          <div className="flex flex-col">
                            <h5 className="mb-1 font-sans text-xs font-medium uppercase leading-tight text-muted-500 dark:text-muted-200">
                              {doctor.user.name}
                            </h5>
                            <h6 className="font-sans text-sm font-normal text-muted-800 dark:text-muted-100">
                              {doctor.ocupation}
                            </h6>
                            <div className="font-sans text-xs">
                              <span className="font-normal text-muted-800 dark:text-muted-100">
                                {doctor.user.email}
                              </span>
                            </div>
                          </div>
                        </div>
                        <span className="absolute end-2 top-2 block opacity-0">
                          <Icon
                            icon="ph:check-circle-duotone"
                            className="h-5 w-5 text-success-500"
                          />
                        </span>
                      </Card>
                    </RadioHeadless>
                  ))}
                </div>
              </fieldset>
            </form>
          </div>

          <div className='col-span-9'>
            <CalendarBig
              events={[
                {
                  id: '1',
                  title: 'Consulta',
                  start: new Date(),
                  end: new Date(new Date().getTime() + 60 * 60 * 1000),
                  participants: [
                    {
                      id: '1',
                      name: 'Carlos Oliveira',
                      avatar: '/img/avatars/1.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '2',
                      name: 'Dr. Paulo Ribeiro',
                      role: 'Médico',
                      avatar: '/img/avatars/15.svg',
                      email: 'paulo@clinica.com'
                    }
                  ]
                },
                {
                  id: '2',
                  title: 'Consulta 1',
                  start: new Date(new Date().setHours(8, 0, 0, 0)),
                  end: new Date(new Date().setHours(9, 0, 0, 0)),
                  participants: [
                    {
                      id: '3',
                      name: 'João Silva',
                      avatar: '/img/avatars/3.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '4',
                      name: 'Dra. Maria Santos',
                      role: 'Médica',
                      avatar: '/img/avatars/8.svg',
                      email: 'maria@clinica.com'
                    }
                  ]
                },
                {
                  id: '3',
                  title: 'Consulta 2',
                  start: new Date(new Date().setHours(9, 30, 0, 0)),
                  end: new Date(new Date().setHours(10, 30, 0, 0)),
                  participants: [
                    {
                      id: '5',
                      name: 'Ana Beatriz',
                      avatar: '/img/avatars/5.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '6',
                      name: 'Dr. Ricardo Souza',
                      role: 'Médico',
                      avatar: '/img/avatars/10.svg',
                      email: 'ricardo@clinica.com'
                    }
                  ]
                },
                {
                  id: '4',
                  title: 'Consulta 3',
                  start: new Date(new Date().setHours(11, 0, 0, 0)),
                  end: new Date(new Date().setHours(12, 0, 0, 0)),
                  participants: [
                    {
                      id: '7',
                      name: 'Mariana Costa',
                      avatar: '/img/avatars/7.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '8',
                      name: 'Dra. Carla Lima',
                      role: 'Médica',
                      avatar: '/img/avatars/12.svg',
                      email: 'carla@clinica.com'
                    }
                  ]
                },
                {
                  id: '5',
                  title: 'Consulta 4',
                  start: new Date(new Date().setHours(13, 0, 0, 0)),
                  end: new Date(new Date().setHours(14, 0, 0, 0)),
                  participants: [
                    {
                      id: '9',
                      name: 'Pedro Santos',
                      avatar: '/img/avatars/9.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '10',
                      name: 'Dr. Fernando Alves',
                      role: 'Médico',
                      avatar: '/img/avatars/14.svg',
                      email: 'fernando@clinica.com'
                    }
                  ]
                },
                {
                  id: '6',
                  title: 'Consulta 5',
                  start: new Date(new Date().setHours(14, 30, 0, 0)),
                  end: new Date(new Date().setHours(15, 30, 0, 0)),
                  participants: [
                    {
                      id: '11',
                      name: 'Luana Silva',
                      avatar: '/img/avatars/11.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '12',
                      name: 'Dr. João Pedro',
                      role: 'Médico',
                      avatar: '/img/avatars/16.svg',
                      email: 'joao.pedro@clinica.com'
                    }
                  ]
                },
                {
                  id: '7',
                  title: 'Consulta 6',
                  start: new Date(new Date().setHours(16, 0, 0, 0)),
                  end: new Date(new Date().setHours(17, 0, 0, 0)),
                  participants: [
                    {
                      id: '13',
                      name: 'Gabriel Oliveira',
                      avatar: '/img/avatars/13.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '14',
                      name: 'Dra. Beatriz Souza',
                      role: 'Médica',
                      avatar: '/img/avatars/18.svg',
                      email: 'beatriz@clinica.com'
                    }
                  ]
                },
                {
                  id: '8',
                  title: 'Consulta 7',
                  start: new Date(new Date().setHours(17, 30, 0, 0)),
                  end: new Date(new Date().setHours(18, 30, 0, 0)),
                  participants: [
                    {
                      id: '15',
                      name: 'Rafael Alves',
                      avatar: '/img/avatars/15.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '16',
                      name: 'Dr. Luiz Henrique',
                      role: 'Médico',
                      avatar: '/img/avatars/19.svg',
                      email: 'luiz.henrique@clinica.com'
                    }
                  ]
                },
                {
                  id: '9',
                  title: 'Consulta 8',
                  start: new Date(new Date().setHours(19, 0, 0, 0)),
                  end: new Date(new Date().setHours(20, 0, 0, 0)),
                  participants: [
                    {
                      id: '17',
                      name: 'Julia Castro',
                      avatar: '/img/avatars/17.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '18',
                      name: 'Dra. Ana Clara',
                      role: 'Médica',
                      avatar: '/img/avatars/20.svg',
                      email: 'ana.clara@clinica.com'
                    }
                  ]
                },
                {
                  id: '10',
                  title: 'Consulta 9',
                  start: new Date(new Date().setHours(20, 30, 0, 0)),
                  end: new Date(new Date().setHours(21, 30, 0, 0)),
                  participants: [
                    {
                      id: '19',
                      name: 'Vinicius Lima',
                      avatar: '/img/avatars/19.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '20',
                      name: 'Dr. Felipe Augusto',
                      role: 'Médico',
                      avatar: '/img/avatars/21.svg',
                      email: 'felipe.augusto@clinica.com'
                    }
                  ]
                },
                {
                  id: '11',
                  title: 'Consulta 10',
                  start: new Date(new Date().setHours(22, 0, 0, 0)),
                  end: new Date(new Date().setHours(23, 0, 0, 0)),
                  participants: [
                    {
                      id: '21',
                      name: 'Leticia Fernandes',
                      avatar: '/img/avatars/21.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '22',
                      name: 'Dra. Marina Silva',
                      role: 'Médica',
                      avatar: '/img/avatars/22.svg',
                      email: 'marina@clinica.com'
                    }
                  ]
                },
                {
                  id: '3',
                  title: 'Reunião',
                  start: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '23',
                      name: 'João Pedro',
                      avatar: '/img/avatars/23.svg',
                      role: 'Participante'
                    },
                    {
                      id: '24',
                      name: 'Maria Luiza',
                      role: 'Participante',
                      avatar: '/img/avatars/24.svg',
                      email: 'maria.luiza@clinica.com'
                    }
                  ]
                },
                {
                  id: '4',
                  title: 'Palestra',
                  start: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '25',
                      name: 'Rafaela Oliveira',
                      avatar: '/img/avatars/25.svg',
                      role: 'Participante'
                    },
                    {
                      id: '26',
                      name: 'Luiz Felipe',
                      role: 'Participante',
                      avatar: '/img/avatars/26.svg',
                      email: 'luiz.felipe@clinica.com'
                    }
                  ]
                },
                {
                  id: '5',
                  title: 'Treinamento',
                  start: new Date(new Date().getTime() + 10 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 10 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '27',
                      name: 'Beatriz Souza',
                      avatar: '/img/avatars/2.svg',
                      role: 'Participante'
                    },
                    {
                      id: '28',
                      name: 'Gabriel Alves',
                      role: 'Participante',
                      avatar: '/img/avatars/4.svg',
                      email: 'gabriel.alves@clinica.com'
                    }
                  ]
                },
                {
                  id: '6',
                  title: 'Avaliação',
                  start: new Date(new Date().getTime() + 12 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 12 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000),
                  participants: [
                    {
                      id: '29',
                      name: 'Juliana Castro',
                      avatar: '/img/avatars/6.svg',
                      role: 'Participante'
                    },
                    {
                      id: '30',
                      name: 'Felipe Henrique',
                      role: 'Participante',
                      avatar: '/img/avatars/20.svg',
                      email: 'felipe.henrique@clinica.com'
                    }
                  ]
                },
                {
                  id: '7',
                  title: 'Consulta Rápida',
                  start: new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000),
                  participants: [
                    {
                      id: '31',
                      name: 'Luisa Fernandes',
                      avatar: '/img/avatars/22.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '32',
                      name: 'Dr. Pedro Silva',
                      role: 'Médico',
                      avatar: '/img/avatars/24.svg',
                      email: 'pedro.silva@clinica.com'
                    }
                  ]
                },
                {
                  id: '8',
                  title: 'Consulta Detalhada',
                  start: new Date(new Date().getTime() + 18 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 18 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '33',
                      name: 'Rafael Lima',
                      avatar: '/img/avatars/11.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '34',
                      name: 'Dra. Marina Oliveira',
                      role: 'Médica',
                      avatar: '/img/avatars/13.svg',
                      email: 'marina.oliveira@clinica.com'
                    }
                  ]
                },
                {
                  id: '9',
                  title: 'Reunião de Planejamento',
                  start: new Date(new Date().getTime() + 20 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 20 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '35',
                      name: 'Beatriz Castro',
                      avatar: '/img/avatars/16.svg',
                      role: 'Participante'
                    },
                    {
                      id: '36',
                      name: 'Luiz Fernando',
                      role: 'Participante',
                      avatar: '/img/avatars/18.svg',
                      email: 'luiz.fernando@clinica.com'
                    }
                  ]
                },
                {
                  id: '10',
                  title: 'Workshop de Equipe',
                  start: new Date(new Date().getTime() + 22 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 22 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '37',
                      name: 'Gabriela Souza',
                      avatar: '/img/avatars/21.svg',
                      role: 'Participante'
                    },
                    {
                      id: '38',
                      name: 'Felipe Augusto',
                      role: 'Participante',
                      avatar: '/img/avatars/23.svg',
                      email: 'felipe.augusto@clinica.com'
                    }
                  ]
                },
                {
                  id: '11',
                  title: 'Conferência Anual',
                  start: new Date(new Date().getTime() + 25 * 24 * 60 * 60 * 1000),
                  end: new Date(new Date().getTime() + 26 * 24 * 60 * 60 * 1000),
                  participants: [
                    {
                      id: '39',
                      name: 'Juliana Lima',
                      avatar: '/img/avatars/25.svg',
                      role: 'Paciente'
                    },
                    {
                      id: '40',
                      name: 'Dr. Luiz Carlos',
                      role: 'Médico',
                      avatar: '/img/avatars/26.svg',
                      email: 'luiz.carlos@clinica.com'
                    }
                  ]
                }
              ]}
              onSelectEvent={(event) => {
                // Manipular quando um evento é clicado
                console.log('Evento selecionado:', event);
              }}
              onSelectSlot={(slotInfo) => {
                // Manipular quando um horário vazio é selecionado
                console.log('Horário selecionado:', slotInfo);
              }}
            />
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default HealthScheduleHome;
