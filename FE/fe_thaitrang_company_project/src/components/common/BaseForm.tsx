import {Form} from 'antd'
import React, {ComponentProps} from 'react'
import {BaseFormItem} from './forms/BaseFormItem'
import {BaseFormList} from './forms/BaseFormList'
import {BaseFormTitle} from './forms/BaseFormTitle'

export type BaseFormProps = Omit<ComponentProps<typeof Form>, 'onFinish'> & { onFinish?: (values: any) => void }

export interface BaseFormInterface<T> extends React.FC<T> {
    Title: typeof BaseFormTitle
    Item: typeof BaseFormItem
    List: typeof BaseFormList
    useForm: typeof Form.useForm
    Provider: typeof Form.Provider
}

export const BaseForm: BaseFormInterface<BaseFormProps> = ({onFinishFailed, layout = 'vertical', ...props}) => {

    return <Form onFinishFailed={onFinishFailed} layout={layout} {...props} />
}

BaseForm.Title = BaseFormTitle
BaseForm.Item = BaseFormItem
BaseForm.List = BaseFormList
BaseForm.useForm = Form.useForm
BaseForm.Provider = Form.Provider
