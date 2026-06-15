import { type FC } from 'react';

interface TableDataProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
}
const TD: FC<TableDataProps> = ({
  className: classes = '',
  children,
  ...props
}) => (
  <td
    className={`border-t border-muted-200 px-3 py-4 font-sans font-normal dark:border-muted-800 ${classes}`}
    valign="middle"
    {...props}
  >
    {children}
  </td>
);

export default TD;
