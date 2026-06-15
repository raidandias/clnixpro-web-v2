const example = `
import React, { useState, useEffect } from "react";
import Pagination from "@/components/elements/base/pagination/Pagination";
import Select from "@/components/elements/form/select/Select";

const demoData = [
  {
    id: 1,
    name: "John Doe",
    role: "Software Engineer",
    email: "johndoe@gmail.com",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Data Scientist",
    email: "janesmith@gmail.com",
  },
  {
    id: 3,
    name: "Bob Johnson",
    role: "Web Developer",
    email: "bobjohnson@gmail.com",
  },
  {
    id: 4,
    name: "Alice Brown",
    role: "UX Designer",
    email: "alicebrown@gmail.com",
  },
  {
    id: 5,
    name: "Charlie Wilson",
    role: "Network Engineer",
    email: "charliewilson@gmail.com",
  },
  {
    id: 6,
    name: "Eva Davis",
    role: "Product Manager",
    email: "evadavis@gmail.com",
  },
  {
    id: 7,
    name: "David Lee",
    role: "Quality Assurance Analyst",
    email: "davidlee@gmail.com",
  },
  {
    id: 8,
    name: "Grace Garcia",
    role: "Business Analyst",
    email: "gracegarcia@gmail.com",
  },
  {
    id: 9,
    name: "Frank Martinez",
    role: "Database Administrator",
    email: "frankmartinez@gmail.com",
  },
  {
    id: 10,
    name: "Helen Hernandez",
    role: "Graphic Designer",
    email: "helenhernandez@gmail.com",
  },
  {
    id: 11,
    name: "George Lopez",
    role: "System Administrator",
    email: "georgelopez@gmail.com",
  },
  {
    id: 12,
    name: "Irene Taylor",
    role: "Frontend Developer",
    email: "irenetaylor@gmail.com",
  },
  {
    id: 13,
    name: "John Doe",
    role: "Software Engineer",
    email: "johndoe@gmail.com",
  },
  {
    id: 14,
    name: "Jane Smith",
    role: "Data Scientist",
    email: "janesmith@gmail.com",
  },
  {
    id: 15,
    name: "Bob Johnson",
    role: "Web Developer",
    email: "bobjohnson@gmail.com",
  },
  {
    id: 16,
    name: "Alice Brown",
    role: "UX Designer",
    email: "alicebrown@gmail.com",
  },
  {
    id: 17,
    name: "Charlie Wilson",
    role: "Network Engineer",
    email: "charliewilson@gmail.com",
  },
  {
    id: 18,
    name: "Eva Davis",
    role: "Product Manager",
    email: "evadavis@gmail.com",
  },
  {
    id: 19,
    name: "David Lee",
    role: "Quality Assurance Analyst",
    email: "davidlee@gmail.com",
  },
  {
    id: 20,
    name: "Grace Garcia",
    role: "Business Analyst",
    email: "gracegarcia@gmail.com",
  },
  {
    id: 21,
    name: "Frank Martinez",
    role: "Database Administrator",
    email: "frankmartinez@gmail.com",
  },
  {
    id: 22,
    name: "Helen Hernandez",
    role: "Graphic Designer",
    email: "helenhernandez@gmail.com",
  },
  {
    id: 23,
    name: "George Lopez",
    role: "System Administrator",
    email: "georgelopez@gmail.com",
  },
  {
    id: 24,
    name: "Irene Taylor",
    role: "Frontend Developer",
    email: "irenetaylor@gmail.com",
  },
  {
    id: 25,
    name: "John Doe",
    role: "Software Engineer",
    email: "johndoe@gmail.com",
  },
  {
    id: 26,
    name: "Jane Smith",
    role: "Data Scientist",
    email: "janesmith@gmail.com",
  },
  {
    id: 27,
    name: "Bob Johnson",
    role: "Web Developer",
    email: "bobjohnson@gmail.com",
  },
  {
    id: 28,
    name: "Alice Brown",
    role: "UX Designer",
    email: "alicebrown@gmail.com",
  },
  {
    id: 29,
    name: "Charlie Wilson",
    role: "Network Engineer",
    email: "charliewilson@gmail.com",
  },
  {
    id: 30,
    name: "Eva Davis",
    role: "Product Manager",
    email: "evadavis@gmail.com",
  },
];

const PaginationRoundedDocs = () => {
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 5,
  });
  const [paginatedList, setPaginatedList] = useState(demoData);
  const [totalCount, setTotalCount] = useState(demoData.length);
  //State effects
  useEffect(() => {
    const filtered = demoData;
    const paginated = filtered.slice(
      (pagination.page - 1) * pagination.pageSize,
      pagination.page * pagination.pageSize
    );
    setPaginatedList(paginated);
    setTotalCount(filtered.length);
  }, [pagination]);
  //Handle page change
  const handlePageChange = (page: number) => {
    setPagination({ ...pagination, page });
  };
  //Handle Page size
  const handlePageSizeChange = (event: any) => {
    const pageSize = Number(event.target.value) || 12;
    setPagination({ ...pagination, pageSize, page: 1 });
  };
  return (
    <div className="w-full">
      <div className="border border-muted-300 dark:border-muted-800 rounded-md overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="p-3 text-start text-sm font-medium tracking-wide text-muted-800 dark:text-muted-100">
                Name
              </th>
              <th className="p-3 text-start text-sm font-medium tracking-wide text-muted-800 dark:text-muted-100">
                Role
              </th>
              <th className="p-3 text-start text-sm font-medium tracking-wide text-muted-800 dark:text-muted-100">
                Email
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedList.map((item) => (
              <tr
                key={item.id}
                className="border-t border-muted-300 text-sm dark:border-muted-800"
              >
                <td className="p-3 text-muted-800 dark:text-muted-100">
                  {item.name}
                </td>
                <td className="p-3 text-muted-500 dark:text-muted-400">
                  {item.role}
                </td>
                <td className="p-3 text-muted-400 dark:text-muted-400">
                  {item.email}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="w-full md:w-auto md:max-w-[180px]">
          <Select
            color="contrast"
            shape="rounded"
            name="pageSize"
            value={pagination.pageSize}
            options={[
              {
                value: "5",
                label: "5 per page",
              },
              {
                value: "10",
                label: "10 per page",
              },
              {
                value: "15",
                label: "15 per page",
              },
              {
                value: "20",
                label: "20 per page",
              },
            ]}
            onChange={handlePageSizeChange}
          />
        </div>
        <Pagination
          buttonSize="sm"
          buttonShape="rounded"
          currentPage={pagination.page}
          totalCount={totalCount}
          pageSize={pagination.pageSize}
          onPageChange={(page) => handlePageChange(page)}
        />
      </div>
    </div>
  );
};

export default PaginationRoundedDocs;
`;

export default example;
