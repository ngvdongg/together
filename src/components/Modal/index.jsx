import { Button, Modal } from 'antd';
import React from 'react';
import ButtonAddComponent from '../../components/Button/AddButton';
import ButtonCancelComponent from '../../components/Button/CancelButton';
import './style.css';

function ModalEvent({
  className,
  handleOk,
  handleCancel,
  titleOk,
  titleCancel,
  isReadOnly = false,
  ...props
}) {

  const buttonFooter = [
    // <Button
    //   key="back"
    //   onClick={handleCancel}
    //   className="modal-event-management-button-cancel">
    //   {titleCancel}
    // </Button>,
    // <Button
    //   key="submit"
    //   onClick={handleOk}
    //   className="modal-event-management-button-ok">
    //   {titleOk}
    // </Button>
    <ButtonCancelComponent
      key="back"
      ClassName="button-cancel"
      text='Cancel'
      onClick={handleCancel}
    />,
    <ButtonAddComponent
      key="submit"
      ClassName="button-add"
      text='Submit'
      onClick={handleOk}
    />
  ];

  if (isReadOnly) {
    delete buttonFooter[1];
  }

  return (
    <Modal
      className={`modal-event-management ${className}`}
      maskClosable={false}
      onCancel={handleCancel}
      footer={buttonFooter}
      {...props}>
      {props.children}
    </Modal>
  );
}

export default ModalEvent;