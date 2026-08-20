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
                title: 'Action 1',
                onClick: () => {}
              },
              {
                title: 'Action 2',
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
              { label: 'AWS', value: 'aws' },
              { label: 'GCP', value: 'gcp' },
              { label: 'Azure', value: 'azure' },
              { label: 'Kubernetes', value: 'k8s' }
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
      title: 'Second Card',
      description: 'This is the second card. Try reordering it.'
    },
    {
      id: '3',
      title: 'Third Card',
      description: 'This is the third card. Drag and drop to reorder.'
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
