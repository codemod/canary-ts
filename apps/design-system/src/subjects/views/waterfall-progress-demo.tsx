import { useTranslations } from "next-intl";
import { useEffect, useState } from 'react'

import { Button, Layout, Text, WaterfallProgress } from '@harnessio/ui/components'

type StageTooltipProps = {
  label: string
  durationMs: number
  start?: string
  end?: string
  range?: string
}

const StageTooltip = ({ label, durationMs, start = '0:00', end = '0:10', range = '0% - 10%' }: StageTooltipProps) => {
  const t = useTranslations("view-waterfall-progress-demo")

  return (
    <div className="min-w-[260px] grid gap-cn-sm">
      <div className="flex items-center gap-cn-xs">
        <span className="size-2 rounded-cn-full bg-cn-success-primary" />
        <Text variant="body-strong">{label}</Text>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-x-cn-md gap-y-cn-2xs">
        <Text color="foreground-3">{t('tooltip-labels-duration')}</Text>
        <Text>{t('tooltip-values-duration-ms', { durationMs: durationMs.toLocaleString() })}</Text>
        <Text color="foreground-3">{t('tooltip-labels-start-time')}</Text>
        <Text>{start}</Text>
        <Text color="foreground-3">{t('tooltip-labels-end-time')}</Text>
        <Text>{end}</Text>
        <Text color="foreground-3">{t('tooltip-labels-timeline-position')}</Text>
        <Text>{range}</Text>
      </div>
    </div>
  )
}

const WaterfallProgressDemo = () => {
const t = useTranslations("view-waterfall-progress-demo");

  const [value, setValue] = useState(50)
  const [startOffset, setStartOffset] = useState(10)
  const [inProgress, setInProgress] = useState(false)
  const [segmentValue, setSegmentValue] = useState(0)
  const [segmentKey, setSegmentKey] = useState(0)

  // Helper: reliably trigger a width transition by ensuring the browser
  // applies width: 0% first, then grows to 10% on the next frame.
  const playSegmentAnimation = () => {
    // Remount the segment example to reset any prior transitions
    setSegmentKey(k => k + 1)
    setSegmentValue(0)
    // Use double-rAF to guarantee a paint with width: 0% before expanding
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSegmentValue(10)
      })
    })
  }

  // Animate the segment anchored at 45% from 0% → 10% width on mount
  useEffect(() => {
    playSegmentAnimation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Layout.Flex direction="column" gapY="lg" className="p-cn-xl max-w-[720px]">
      <Text variant="heading-section">{t('headings-waterfall-progress-demo')}</Text>

      <Layout.Flex direction="column" gapY="sm">
        <Text variant="body-strong">{t('sections-basic-heading')}</Text>
        <WaterfallProgress className="w-full" value={value} startOffset={startOffset} label={t('sections-basic-progress-label')} />
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="sm">
        <Text variant="body-strong">{t('sections-clamping-heading')}</Text>
        <WaterfallProgress className="w-full" value={50} startOffset={90} theme="warning" label={t('sections-clamping-progress-label')} />
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="sm">
        <Text variant="body-strong">{t('sections-empty-states-heading')}</Text>
        <WaterfallProgress className="w-full" value={0} startOffset={20} theme="muted" label={t('sections-empty-states-value-zero-label')} />
        <WaterfallProgress className="w-full" value={40} startOffset={100} theme="muted" label={t('sections-empty-states-offset-hundred-label')} />
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="sm">
        <Text variant="body-strong">{t('sections-in-progress-tooltip-heading')}</Text>
        <WaterfallProgress
          className="w-full"
          value={30}
          startOffset={20}
          inProgress
          theme="info"
          label={t('sections-in-progress-tooltip-progress-label')}
          tooltipContent={<div className="max-w-[240px]">{t('sections-in-progress-tooltip-tooltip-description')}</div>}
        />
      </Layout.Flex>

      <Layout.Flex direction="column" gapY="sm">
        <Text variant="body-strong">{t('sections-interactive-heading')}</Text>
        <Layout.Flex gapX="sm">
          <Button size="sm" onClick={() => setValue(v => Math.max(v - 10, 0))}>{t('sections-interactive-buttons-decrease-value')}</Button>
          <Button size="sm" onClick={() => setValue(v => Math.min(v + 10, 120))}>{t('sections-interactive-buttons-increase-value')}</Button>
          <Button size="sm" onClick={() => setStartOffset(s => Math.max(s - 10, 0))}>{t('sections-interactive-buttons-decrease-offset')}</Button>
          <Button size="sm" onClick={() => setStartOffset(s => Math.min(s + 10, 120))}>{t('sections-interactive-buttons-increase-offset')}</Button>
          <Button size="sm" variant={inProgress ? 'outline' : 'primary'} onClick={() => setInProgress(p => !p)}>{t('sections-interactive-buttons-toggle-in-progress')}</Button>
        </Layout.Flex>
        <WaterfallProgress
          className="w-full"
          value={value}
          startOffset={startOffset}
          inProgress={inProgress}
          theme="success"
          label={t('sections-interactive-progress-label', { "startOffset": startOffset, "value": value })}
          tooltipContent={
            <div>
              <div>{t('sections-interactive-tooltip-start-offset', { "startOffset": startOffset })}</div>
              <div>{t('sections-interactive-tooltip-value', { "value": value })}</div>
            </div>
          }
        />

        <Layout.Flex gapX="sm" align="center">
          <Button size="sm" onClick={playSegmentAnimation}>{t('sections-interactive-buttons-replay-animated-segment')}</Button>
          <Text color="foreground-3">{t('sections-interactive-animated-segment-description')}</Text>
        </Layout.Flex>
        <WaterfallProgress
          key={segmentKey}
          className="w-full"
          value={segmentValue}
          startOffset={45}
          theme="warning"
          label={t('sections-interactive-animated-segment-label')}
          tooltipContent={<StageTooltip label={t('tooltip-stage-label-pre-deployment')} durationMs={10000} range="45% - 55%" />}
          tooltipProps={{
            side: 'bottom',
            align: 'center'
          }}
        />
      </Layout.Flex>
    </Layout.Flex>
  )
}

export default WaterfallProgressDemo
