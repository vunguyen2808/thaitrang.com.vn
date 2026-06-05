import { BaseForm, BaseFormInterface, BaseFormProps } from '@app/components/common/BaseForm'
import React from 'react'
import { BaseButtonsGroup } from './forms/BaseButtonsGroup/BaseButtonsGroup'
import { BaseFormItem } from './forms/BaseFormItem'
import { BaseFormList } from './forms/BaseFormList'
import { BaseFormTitle } from './forms/BaseFormTitle'

export interface BaseButtonsFormProps extends BaseFormProps {
    isFieldsChanged: boolean
    // initialValues: any
    setFieldsChanged?: (state: boolean) => void
    footer?: React.ReactElement
    loading?: boolean
    onClickBtnCancel?: () => void
}

export const BaseButtonsForm: BaseFormInterface<BaseButtonsFormProps> = ({
    form,
    // initialValues,
    onClickBtnCancel,
    isFieldsChanged,
    setFieldsChanged,
    footer,
    loading = false,
    children,
    ...props
}) => {
    const [formDefault] = BaseForm.useForm()
    const currentForm = form || formDefault

    const onCancel = () => {
        currentForm?.resetFields()
        setFieldsChanged && setFieldsChanged(false)
        onClickBtnCancel && onClickBtnCancel()
    }

    return (
        <BaseForm form={currentForm} {...props}>
            {children}
            {isFieldsChanged && (footer || <BaseButtonsGroup loading={loading} onCancel={onCancel} />)}
        </BaseForm>
    )
}

BaseButtonsForm.Title = BaseFormTitle
BaseButtonsForm.Item = BaseFormItem
BaseButtonsForm.List = BaseFormList
BaseButtonsForm.useForm = BaseForm.useForm
BaseButtonsForm.Provider = BaseForm.Provider
