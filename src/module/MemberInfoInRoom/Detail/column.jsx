import { Tooltip } from 'antd';
import React from 'react';
import { Link } from 'react-router-dom';

const column = (props) => {
  const { match} = props;

  return [
    {
      title: 'No.',
      dataIndex: 'no',
      key: 'no',
       width: 10,
      align: 'center',
    //   render: (text) => (
    //     <span className="text-center">{text}</span>
    //   )
    },
    {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
        width: 70,
        align: 'center',
        render: (text) => (
          // <Tooltip placement="bottomLeft" title={text}>
          //   <span className="table_tooltip table_tooltip_id">{text}</span>
          // </Tooltip>
          <div className="table_tooltip_id">
          {text}
        </div>
        )
    },
    {
      title: 'Param Name',
      dataIndex: 'paramName',
      key: 'paramName',
      width: 100,
      align: 'center',
      render: (text) => (
        // <Tooltip placement="bottomLeft" title={text}>
        //   <span className="table_tooltip table_tooltip_name">{text}</span>
        // </Tooltip>
        <div className="table_tooltip_name">
          {text}
        </div>
      )
    },
    {
      title: 'Param info',
      dataIndex: 'paramInfo',
      key: 'paramInfo',
      width: 100,
      // align: 'center',
      render: (text) => (
        // <Tooltip placement="bottom" title={text}>
        //   <span className="table_tooltip table_tooltip_address">{text}</span>
        // </Tooltip>
        <div className="table_tooltip_address">
          {text}
      </div>
      )
    },
    {
      title: 'Note',
      dataIndex: 'note',
      key: 'note',
      align: 'center',
      width: 100,
      render: (text, field) => (
            <div className="table_tooltip_phone">
              {text}
            </div>
      )
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      width: 100,
      align: 'center',
      render: (text) => (
        // <Tooltip placement="bottom" title={text}>
        //   <span className="table_tooltip table_tooltip_updateDt">{text}</span>
        // </Tooltip>
        <div className="table_tooltip_updateDt">
              {text}
        </div>
      )
    }
  ];
};

export default column;
