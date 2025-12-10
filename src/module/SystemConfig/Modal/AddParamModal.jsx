
import { Button } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import Input from '../../../../src/components/Input';
import TextArea from '../../../components/TextArea'
import ModalEvent from '../../../../src/components/Modal';
import '../Modal/style.css';

function AddParamModal(props) {
    const { translate, isEdit, isReadOnly,  isOpen, onClose, onSave} = props;
    // const visible = useSelector(state => state.EventManagement.visibleModal.gift);
    /** Optional arguments are used to validate */
    const { register, errors, control, setValue, getValues, setError, clearError, triggerValidation } = useForm({
        validateCriteriaMode: 'all',
        mode: 'onChange',
        // validationSchema: schemaGift(translate)
    });
     /** On submit. */
  const onSubmit = async () => {


    
    hideModal();
  };
  
  /** Hide modal. */
  const hideModal = () => {
     onClose();
  };
  return (
    <ModalEvent
      isReadOnly={isReadOnly}
      className="event-modal-gift"
      open={isOpen}
    //   title={translate('eventManagement.titleGift')}
      titleCancel={'eventManagement.cancel'}
      titleOk={'eventManagement.save'}
      handleCancel={onClose}
      handleOk={onSubmit}>
      <form>
        <div className="event-modal-param-row-1">
          <div>
            <Input
                id="param-name"
                classname_input="input-user-name"
                name="paramName"
                inputTitle='Param Name'
                hidden={true}
                autoFocus={true}
                autoComplete="off"
                register={register()}
                // errors={errors.paramName && errors.paramName.message}
            />
          </div>
        </div>
        <div className="event-modal-param-row-1a">
          <Input
            classname_input="param-info"
            name="paramInfo"
            inputTitle='Param Info'
            hidden={true}
            autoComplete="off"
            register={register()}
            // errors={errors.paramInfo && errors.paramInfo.message}
        />
        </div>
        <div className="event-modal-param-row-3">
          <TextArea
            name="note"
            textTitle='Note'
            hidden={true}
            disabled={isReadOnly}
            autoComplete="off"
            maxWidth="490px"
            ClassNameTextarea="event-modal-param-note"
            register={register()}
            // errors={errors.description && errors.description.message}
          />
        </div>
      </form>
    </ModalEvent>
  );

}

export default AddParamModal;