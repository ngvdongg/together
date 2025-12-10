import React from 'react';
import { withLocalize } from 'react-localize-redux';
import ModalCustom from './ModalCustom';
import './style.scss';

function ModalConfirm({
  type = 1,
  visible,
  onCancel,
  onSubmit,
  content,
  title,
  cancelText,
  submitText,
  classNameModal
}) {
  return (
    <ModalCustom
      typeModal='confirm'
      classNameModal={`modal-confirm-${type} ${classNameModal}`}
      titleConfirm={title}
      visible={visible}
      onCancel={onCancel}
      classNameCancel="modal-confirm-button-no"
      titleCancel={cancelText}
      onSubmit={onSubmit}
      classNameSubmit="modal-confirm-button-yes"
      titleSubmit={submitText}
    >
      {content}
    </ModalCustom>
  );
}

export default withLocalize(ModalConfirm);