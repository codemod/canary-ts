import { useTranslations } from "next-intl";
import { useEffect, useState } from 'react'

import {
  Button,
  IconV2,
  Layout,
  Link,
  LogoV2,
  MoreActionsTooltip,
  StatsPanel,
  StatusBadge,
  Table,
  Tabs,
  Tag,
  Text,
  TimeAgoCard,
  Toggle,
  ViewOnly,
  ViewOnlyProps,
  Widgets
} from '@harnessio/ui/components'
import { Page } from '@harnessio/views'

const dataMock: ViewOnlyProps[] = [
  {
    title: 'Overview',
    data: [
      {
        label: 'Connector name',
        value: 'Harness Docker'
      },
      {
        label: 'Connector ID',
        value: 'harnessdocker'
      },
      {
        label: 'Type',
        value: 'Docker'
      },
      {
        label: 'Created On',
        value: '02/08/2024'
      },
      {
        label: 'Created By',
        value: 'brad.rydzewski'
      },
      {
        label: 'Terms of service agreed to',
        value: '02/08/2024'
      },
      {
        label: 'Updated By',
        value: 'brad.rydzewski'
      }
    ]
  },
  {
    title: 'Cloning',
    data: [
      {
        label: 'SSH Key',
        value: (
          <div className="flex items-center gap-cn-3xs">
            <IconV2 name="custom-secret-manager" /> secret-1
          </div>
        )
      }
    ]
  },
  {
    title: 'Connection',
    data: [
      {
        label: 'Delegates',
        value: (
          <div className="flex flex-wrap items-center gap-cn-md">
            <div className="inline-flex items-center gap-cn-3xs">
              <LogoV2 size="xs" name="app-dynamics" /> delegate-1
            </div>
            <div className="inline-flex items-center gap-cn-3xs">
              <LogoV2 size="xs" name="katalon" /> delegate-2
            </div>
          </div>
        )
      }
    ]
  },
  {
    title: 'Resources',
    data: [
      {
        label: 'Organization',
        value: 'Octocat'
      },
      {
        label: 'Repository',
        value: 'Octocat'
      },
      {
        label: 'Test Repository',
        value: 'Octocat'
      },
      {
        label: 'Branch',
        value: 'main'
      },
      {
        label: 'Connector',
        value: 'Docker'
      },
      {
        label: 'Secret',
        value: 'AWS secret'
      }
    ]
  },
  {
    title: 'Metadata',
    data: [
      {
        label: 'Labels',
        value: (
          <Layout.Flex wrap="wrap" gap="xs">
            <Tag variant="secondary" value="connector" theme="violet" />
            <Tag variant="secondary" value="new" theme="violet" />
            <Tag variant="secondary" value="main" theme="violet" />
            <Tag variant="secondary" value="integration" theme="violet" />
            <Tag variant="secondary" value="automation" theme="violet" />
            <Tag variant="secondary" value="test" theme="violet" />
            <Tag variant="secondary" value="dev" theme="violet" />
            <Tag variant="secondary" value="prod" theme="violet" />
          </Layout.Flex>
        )
      },
      {
        label: 'Description',
        value: 'Preconfigured Docker connector for use in Harness.'
      }
    ]
  }
]

export const ViewOnlyView = () => {
const t = useTranslations("view-only-connector-details");

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => {
      if (t) clearTimeout(t)
    }
  }, [])

  const actions = (
    <>
      <Button onClick={() => console.log('Click')} disabled={isLoading}>{t('buttons-test-connection')}</Button>
      <MoreActionsTooltip
        actions={[
          { title: 'Action 1', onClick: () => console.log('Action 1') },
          { title: 'Action 2', onClick: () => console.log('Action 2') }
        ]}
        buttonVariant="outline"
        disabled={isLoading}
      />
    </>
  )

  return (
    <Page.Root>
      <Page.Header
        isLoading={isLoading}
        backLink={{
          linkText: t('navigation-back-to-connectors'),
          linkProps: { to: '/' }
        }}
        logoName="node-js"
        title={t('header-title-harnessdocker')}
        description={t('descriptions-preconfigured-docker-connector-for-use-in-harness')}
        actions={actions}
      >
        <Layout.Flex wrap="wrap" gap="xs" align="baseline">
          <Text color="foreground-3">{t('labels-labels')}</Text>
          <Tag variant="secondary" value="connector" theme="violet" />
          <Tag variant="secondary" value="new" theme="violet" />
          <Tag variant="secondary" value="main" theme="violet" />
          <Tag variant="secondary" value="integration" theme="violet" />
          <Tag variant="secondary" value="automation" theme="violet" />
          <Tag variant="secondary" value="+3 labels" theme="violet" />
        </Layout.Flex>
        <StatsPanel
          isLoading={isLoading}
          data={[
            {
              label: t('stats-created'),
              value: <TimeAgoCard timestamp="Dec 6, 2024" />
            },
            { label: t('stats-last-updated'), value: undefined },
            {
              label: t('stats-last-status-check'),
              value: <TimeAgoCard timestamp="Jun 6, 2025" />
            },
            { label: t('stats-last-successful-check'), value: undefined },
            {
              label: t('stats-connection-status'),
              value: (
                <StatusBadge variant="status" theme="success">{t('status-success')}</StatusBadge>
              )
            }
          ]}
        />
      </Page.Header>
      <Page.Content>
        <Tabs.NavRoot defaultValue="/dashboard">
          <Tabs.List variant="overlined" className="mb-cn-3xl">
            <Tabs.Trigger value="/dashboard">{t('tabs-configuration')}</Tabs.Trigger>
            <Tabs.Trigger value="/analytics">{t('tabs-references')}</Tabs.Trigger>
            <Tabs.Trigger value="/reports">{t('tabs-activity-history')}</Tabs.Trigger>
          </Tabs.List>
        </Tabs.NavRoot>

        <Widgets.Root>
          <Widgets.Item title={t('widgets-connector-details')}>
            {dataMock.map((props, index) => (
              <ViewOnly key={index} {...props} isLoading={isLoading} />
            ))}
          </Widgets.Item>

          <Widgets.Item
            title={t('widgets-activity-history')}
            moreLink={{
              to: '/'
            }}
          >
            {dataMock.slice(0, 2).map((props, index) => (
              <ViewOnly key={index} {...props} isLoading={isLoading} />
            ))}
          </Widgets.Item>

          <Widgets.Item
            title={t('widgets-secrets')}
            moreLink={{
              to: '/'
            }}
            isWidgetTable
          >
            <Table.Root>
              <Table.Header>
                <Table.Row>
                  <Table.Head>{t('table-headers-event')}</Table.Head>
                  <Table.Head>{t('table-headers-type')}</Table.Head>
                  <Table.Head>{t('table-headers-scope')}</Table.Head>
                  <Table.Head>{t('table-headers-created')}</Table.Head>
                  <Table.Head />
                </Table.Row>
              </Table.Header>
              <Table.Body>
                <Table.Row>
                  <Table.Cell>
                    <Layout.Flex direction="row" gap="xs" align="center">
                      <LogoV2 name="servicenow" />
                      <Text color="foreground-1" variant="body-strong">{t('table-rows-secretfile-name')}</Text>
                    </Layout.Flex>
                  </Table.Cell>
                  <Table.Cell>{t('table-rows-secretfile-type-pipeline')}</Table.Cell>
                  <Table.Cell>
                    <Link to="/">{t('table-rows-secretfile-scope-default-project')}</Link>
                  </Table.Cell>
                  <Table.Cell>
                    <TimeAgoCard timestamp="Dec 6, 2024" textProps={{ wrap: 'nowrap' }} />
                  </Table.Cell>
                  <Table.Cell align="right" width="40">
                    <Toggle prefixIcon="pin" iconOnly tooltipProps={{ content: t('tooltips-toggle-pin') }} />
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <Layout.Flex direction="row" gap="xs" align="center">
                      <LogoV2 name="android" />
                      <Text color="foreground-1" variant="body-strong">{t('table-rows-testsecret-name')}</Text>
                    </Layout.Flex>
                  </Table.Cell>
                  <Table.Cell>{t('table-rows-testsecret-type-secret')}</Table.Cell>
                  <Table.Cell>
                    <Link to="/">{t('table-rows-testsecret-scope-default-project')}</Link>
                  </Table.Cell>
                  <Table.Cell>
                    <TimeAgoCard timestamp="Dec 6, 2024" textProps={{ wrap: 'nowrap' }} />
                  </Table.Cell>
                  <Table.Cell align="right" width="40">
                    <Toggle prefixIcon="pin" iconOnly tooltipProps={{ content: t('tooltips-toggle-pin') }} />
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <Layout.Flex direction="row" gap="xs" align="center">
                      <LogoV2 name="argo" />
                      <Text color="foreground-1" variant="body-strong">{t('table-rows-jamiegit-name')}</Text>
                    </Layout.Flex>
                  </Table.Cell>
                  <Table.Cell>{t('table-rows-jamiegit-type-service')}</Table.Cell>
                  <Table.Cell>
                    <Link to="/">{t('table-rows-jamiegit-scope-default-project')}</Link>
                  </Table.Cell>
                  <Table.Cell>
                    <TimeAgoCard timestamp="Dec 6, 2024" textProps={{ wrap: 'nowrap' }} />
                  </Table.Cell>
                  <Table.Cell align="right" width="40">
                    <Toggle prefixIcon="pin" iconOnly tooltipProps={{ content: t('tooltips-toggle-pin') }} />
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <Layout.Flex direction="row" gap="xs" align="center">
                      <LogoV2 name="artifactory" />
                      <Text color="foreground-1" variant="body-strong">{t('table-rows-nofar123-name')}</Text>
                    </Layout.Flex>
                  </Table.Cell>
                  <Table.Cell>{t('table-rows-nofar123-type-template')}</Table.Cell>
                  <Table.Cell>
                    <Link to="/">{t('table-rows-nofar123-scope-default-project')}</Link>
                  </Table.Cell>
                  <Table.Cell>
                    <TimeAgoCard timestamp="Dec 6, 2024" textProps={{ wrap: 'nowrap' }} />
                  </Table.Cell>
                  <Table.Cell align="right" width="40">
                    <Toggle prefixIcon="pin" iconOnly tooltipProps={{ content: t('tooltips-toggle-pin') }} />
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <Layout.Flex direction="row" gap="xs" align="center">
                      <LogoV2 name="android" />
                      <Text color="foreground-1" variant="body-strong">{t('table-rows-nofarb-name')}</Text>
                    </Layout.Flex>
                  </Table.Cell>
                  <Table.Cell>{t('table-rows-nofarb-type-secret')}</Table.Cell>
                  <Table.Cell>
                    <Link to="/">{t('table-rows-nofarb-scope-default-project')}</Link>
                  </Table.Cell>
                  <Table.Cell>
                    <TimeAgoCard timestamp="Dec 6, 2024" textProps={{ wrap: 'nowrap' }} />
                  </Table.Cell>
                  <Table.Cell align="right" width="40">
                    <Toggle prefixIcon="pin" iconOnly tooltipProps={{ content: t('tooltips-toggle-pin') }} />
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <Layout.Flex direction="row" gap="xs" align="center">
                      <LogoV2 name="servicenow" />
                      <Text color="foreground-1" variant="body-strong">{t('table-rows-githubtoken-name')}</Text>
                    </Layout.Flex>
                  </Table.Cell>
                  <Table.Cell>{t('table-rows-githubtoken-type-pipeline')}</Table.Cell>
                  <Table.Cell>
                    <Link to="/">{t('table-rows-githubtoken-scope-default-project')}</Link>
                  </Table.Cell>
                  <Table.Cell>
                    <TimeAgoCard timestamp="Dec 6, 2024" textProps={{ wrap: 'nowrap' }} />
                  </Table.Cell>
                  <Table.Cell align="right" width="40">
                    <Toggle prefixIcon="pin" iconOnly tooltipProps={{ content: t('tooltips-toggle-pin') }} />
                  </Table.Cell>
                </Table.Row>
              </Table.Body>
            </Table.Root>
          </Widgets.Item>
        </Widgets.Root>
      </Page.Content>
    </Page.Root>
  )
}
