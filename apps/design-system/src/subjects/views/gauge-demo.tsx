import { useTranslations } from "next-intl";
import { Gauge, Layout, Popover, Text } from '@harnessio/ui/components'

const GaugeDemo = () => {
const t = useTranslations("view-gauge-demo");

  return (
    <Layout.Flex direction="column" gapY="xl" className="p-cn-xl max-w-[960px]">
      <Text variant="heading-section">{t('headings-gauge-demo')}</Text>

      <Layout.Flex direction="column" gapY="md">
        <Text variant="body-strong">{t('sections-sizes')}</Text>
        <Layout.Flex gapX="lg" wrap="wrap" align="end">
          <Gauge size="3xs" value={65} label={t('labels-score-3xs')} showValue={false} />
          <Gauge size="2xs" value={65} label={t('labels-score-2xs')} />
          <Gauge size="xs" value={65} label={t('labels-score-xs')} />
          <Gauge size="sm" value={65} label={t('labels-score-sm')} />
          <Gauge size="md" value={65} label={t('labels-score-md')} />
          <Gauge size="lg" value={65} label={t('labels-score-lg')} />
        </Layout.Flex>
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="md">
        <Text variant="body-strong">{t('sections-status-auto')}</Text>
        <Layout.Flex gapX="lg" wrap="wrap">
          <Gauge size="md" value={15} label={t('labels-score-low-status')} />
          <Gauge size="md" value={65} label={t('labels-score-medium-status')} />
          <Gauge size="md" value={85} label={t('labels-score-high-status')} />
        </Layout.Flex>
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="md">
        <Text variant="body-strong">{t('sections-value-formats')}</Text>
        <Layout.Flex gapX="lg" wrap="wrap">
          <Gauge size="lg" value={85} label={t('labels-percent')} />
          <Gauge size="lg" value={1.5} max={10} valueFormat="fraction" precision={1} label={t('labels-fraction')} />
          <Gauge size="lg" value={72} valueFormat="score" label={t('labels-score-format')} />
        </Layout.Flex>
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="md">
        <Text variant="body-strong">{t('sections-explicit-status-custom-description')}</Text>
        <Layout.Flex gapX="lg" wrap="wrap">
          <Gauge size="md" value={50} status="poor" label={t('labels-forced-poor')} />
          <Gauge size="md" value={15} status="none" label={t('labels-neutral')} />
          <Gauge
            size="md"
            value={40}
            thresholds={{ poor: 50, fair: 80 }}
            statusLabelMap={{
              poor: t('statuses-at-risk'),
              fair: t('statuses-watch-custom'),
              good: t('statuses-healthy')
            }}
            label={t('labels-custom')}
          />
          <Gauge
            size="md"
            value={65}
            label={t('labels-popover')}
            description={
              <Popover
                triggerType="click"
                title={t('popover-title-details')}
                side="top"
                align="center"
                content={
                  <Layout.Flex direction="column" gapY="2xs" className="p-cn-xs">
                    <Text variant="caption-normal">{t('descriptions-open-issues-count')}</Text>
                    <Text variant="caption-normal">{t('descriptions-fixed-this-week-count')}</Text>
                  </Layout.Flex>
                }
              >
                <button type="button" className="underline decoration-dotted underline-offset-2">
                  <Text variant="caption-normal" color="warning" align="center">{t('statuses-watch')}</Text>
                </button>
              </Popover>
            }
          />
          <Gauge
            size="md"
            value={85}
            label={t('labels-score-with-description')}
            description={
              <Layout.Flex direction="column" gapY="2xs" align="center">
                <Text variant="caption-normal" color="success" align="center">{t('statuses-good')}</Text>
                <Text variant="caption-normal" color="foreground-3" align="center">{t('descriptions-updated-5-min-ago')}</Text>
              </Layout.Flex>
            }
          />
        </Layout.Flex>
      </Layout.Flex>
    </Layout.Flex>
  )
}

export default GaugeDemo
