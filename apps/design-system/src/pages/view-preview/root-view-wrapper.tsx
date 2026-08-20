import { useTranslations } from "next-intl";
import { FC, PropsWithChildren } from 'react'

import { Breadcrumb, Topbar } from '@harnessio/ui/components'

import { AppViewWrapper, AppViewWrapperProps } from './app-view-wrapper'

const RootViewWrapper: FC<PropsWithChildren<Omit<AppViewWrapperProps, 'breadcrumbs'>>> = ({
  children,
  asChild,
  childrenWrapperClassName
}) => {
const t = useTranslations("view-preview-root-view-wrapper");

  return (
    <AppViewWrapper
      asChild={asChild}
      childrenWrapperClassName={childrenWrapperClassName}
      breadcrumbs={
        <Topbar.Root className="bg-cn-0 sticky top-0 z-20">
          <Topbar.Left>
            <Breadcrumb.Root className="select-none">
              <Breadcrumb.List>
                <Breadcrumb.Item>
                  <Breadcrumb.Link href="#">{t('breadcrumbs-primary-link')}</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item>
                  <Breadcrumb.Link href="#">{t('breadcrumbs-secondary-link')}</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item>{t('breadcrumbs-current-page')}</Breadcrumb.Item>
              </Breadcrumb.List>
            </Breadcrumb.Root>
          </Topbar.Left>
        </Topbar.Root>
      }
    >
      {children}
    </AppViewWrapper>
  )
}

export default RootViewWrapper
