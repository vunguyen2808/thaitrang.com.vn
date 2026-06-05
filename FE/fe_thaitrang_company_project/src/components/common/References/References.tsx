import React from 'react'
import { useTranslation } from 'react-i18next'
import * as S from './References.styles'

export const References: React.FC = () => {
  const { t } = useTranslation()
  return (
    <S.ReferencesWrapper>
      <p className='text-gray-400 font-semibold text-xs'>{t('copyRight')}</p>
    </S.ReferencesWrapper>
  )
}
