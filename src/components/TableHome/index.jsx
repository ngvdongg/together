import { ConfigProvider, Pagination, Table } from 'antd';
import React from 'react';
import './style.css';

export default ({
  pageSizeOptions = ['10', '20', '50', '100'],
  pageSize = 10,
  marginTop = '8px',
  marginBottom = '100px',
  width,
  total,
  page,
  data,
  indexKey,
  loading = true,
  columns = [],
  scroll,
  code = 'ko',
  className,
  showPagination = showPagination,
  onChangePage = () => { },
  onChangeSizePage = () => { },
  ...props
}) => {
  return (
    <div className={`table-data-master-home ${className}`} style={{ marginTop: marginTop, width: width ? width : null ,marginBottom: marginBottom }}>
      {/* <ConfigProvider locale={code === 'ko' ? ko_KR : en_US}> */}
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
          loading={loading}
          rowKey={data => indexKey === true ? data.index : data.id}
          onRow={(record) => ({
            onClick: () => {
              props.onRow && props.onRow(record);
            }
          })}
          {...props}
          scroll={scroll}
        />
        {showPagination ?
          <Pagination
            size="small"
            showSizeChanger={true}
            showQuickJumper={true}
            defaultCurrent={1}
            current={page}
            total={total}
            pageSize={pageSize}
            pageSizeOptions={pageSizeOptions}
            onShowSizeChange={(page, size) => {
              onChangeSizePage(page, size);
            }}
            onChange={page => onChangePage({ page })}
          /> : ''}
      {/* </ConfigProvider> */}
    </div>
  );
};
