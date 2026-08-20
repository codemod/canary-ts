import { useTranslations } from "next-intl";
import { useState } from 'react'

import {
  Accordion,
  CardData,
  Checkbox,
  DraggableCardList,
  Drawer,
  IconV2,
  MoreActionsTooltip,
  Select
} from '@harnessio/ui/components'

export const DraggableCardsDemo = () => {
const t = useTranslations("view-draggable-cards-demo");

  // Sample card data
  const [cards, setCards] = useState<CardData[]>([
    {
      id: '1',
      title: (
        <div className="flex w-full items-center justify-between">
          <span className="flex items-center">
            <IconV2 name="ai" size="md" />
            <span className="ml-cn-xs">{t('cards-first-card-title')}</span>
          </span>
          <MoreActionsTooltip
            actions={[
              {
                title: t('actions-action-1-title'),
                onClick: () => {}
              },
              {
                title: t('actions-action-2-title'),
                onClick: () => {}
              }
            ]}
          />
        </div>
      ),
      description: (
        <div>
          <Select
            options={[
              { label: t('options-aws-label'), value: 'aws' },
              { label: t('options-gcp-label'), value: 'gcp' },
              { label: t('options-azure-label'), value: 'azure' },
              { label: t('options-kubernetes-label'), value: 'k8s' }
            ]}
            placeholder={t('forms-infrastructure-select-placeholder')}
            onChange={() => {}}
            label={t('forms-infrastructure-settings-label')}
          />

          <Accordion.Root type="single" collapsible>
            <Accordion.Item value="advanced">
              <Accordion.Trigger>{t('accordion-advanced-settings-trigger')}</Accordion.Trigger>
              <Accordion.Content>
                <Checkbox id="enable-monitoring" label={t('checkboxes-enable-monitoring-label')} />
                <Checkbox id="auto-scaling" label={t('checkboxes-enable-auto-scaling-label')} />
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      )
    },
    {
      id: '2',
      title: t('cards-second-card-title'),
      description: t('cards-second-card-description')
    },
    {
      id: '3',
      title: t('cards-third-card-title'),
      description: t('cards-third-card-description')
    }
  ])

  return (
    <Drawer.Root>
      <Drawer.Trigger>{t('buttons-open')}</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>{t('headings-environment')}</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <DraggableCardList cards={cards} setCards={setCards} />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  )
}

export default DraggableCardsDemo
