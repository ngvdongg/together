import { Modal } from 'antd';
import React, {useEffect} from 'react';
import ButtonComponent from '../Button';

function ModalCustom({
  typeModal = 'form',
  classNameModal,
  titleConfirm,
  visible,
  onCancel,
  classNameCancel,
  titleCancel,
  onSubmit,
  classNameSubmit,
  titleSubmit,
  handleSubmit,
  ...props
}) {
  useEffect(() => {
    setTimeout(() => {
      if(document.getElementById('submit')) {
        document.getElementById('submit').focus();
      }
    }, 10);
  });
  return (
    <Modal
      className={classNameModal}
      title={titleConfirm}
      visible={visible}
      onCancel={onCancel}
      maskClosable={false}
      footer={[
        <ButtonComponent
          key={0}
          text={titleCancel}
          ClassName={classNameCancel}
          onClick={onCancel}
        />,
        <ButtonComponent
          id = 'submit'
          autoFocus = {true}
          key={1}
          text={titleSubmit}
          ClassName={classNameSubmit}
          onClick={(typeModal === 'form') ? handleSubmit(onSubmit) : onSubmit}
        />,
      ]}
    >
      <form onSubmit={(typeModal === 'form') ? handleSubmit(onSubmit) : onSubmit}>
        {props.children}
      </form>
    </Modal>
  );
}

export default ModalCustom;