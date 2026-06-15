const example = `
<div className="w-full bg-white dark:bg-muted-950 border border-muted-200 dark:border-muted-900 rounded-lg overflow-x-auto">
  <Table>
    <thead>
      <tr className="bg-muted-50 dark:bg-muted-900">
        <TH className="min-w-[100px]">Order Id</TH>
        <TH className="min-w-[180px]">Customer</TH>
        <TH>Completed</TH>
        <TH className="min-w-[130px]">Date</TH>
        <TH>Status</TH>
        <TH>Actions</TH>
      </tr>
    </thead>
    <tbody>
      {recentOrders.map((order, index) => (
        <tr key={index}>
          <TD className="font-sans text-sm text-muted-400 dark:text-muted-500">
            <span>{order.id}</span>
          </TD>
          <TD>
            <a className="flex items-center gap-2">
              <Avatar
                size="xs"
                src={order.customer.avatar}
                alt="customer image"
              />
              <div className="font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                <span>{order.customer.name}</span>
              </div>
            </a>
          </TD>
          <TD>
            <CircleChartWidget
              height={44}
              width={44}
              circlePercentage={order.progress.percentage}
            >
              <div className="font-sans text-xs font-bold text-muted-800 dark:text-muted-100">
                <span className="">{order.progress.percentage}%</span>
              </div>
            </CircleChartWidget>
          </TD>
          <TD className="text-sm font-medium text-muted-400 dark:text-muted-500">
            {order.date}
          </TD>
          <TD>
            <Tag
              color={getTagColor(order.progress.statusText)}
              shape="full"
              variant="pastel"
            >
              {order.progress.statusText}
            </Tag>
          </TD>
          <TD className="has-text-centered">
            <ButtonLink href="#" size="sm">
              Details
            </ButtonLink>
          </TD>
        </tr>
      ))}
    </tbody>
  </Table>
</div>
`;

export default example;
