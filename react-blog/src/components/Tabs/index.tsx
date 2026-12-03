import { Box, Button } from "@mui/material"
import  { useState, type ReactNode } from "react"


interface Tab {
  id: string,
  title: string
  content: ReactNode
}

interface TabsProps {
  tabs: Record<string, Tab>
  defaultActiveTabId: string
}

export const Tabs = ({ tabs, defaultActiveTabId }: TabsProps) => {
  const tabKeys = Object.keys(tabs);

 const [activeTabId, setActiveTabId] = useState<string>(
    defaultActiveTabId && tabs[defaultActiveTabId] ? defaultActiveTabId : tabKeys[0] ?? ""
  );

  const onSelectTab = (id: string) => {
    setActiveTabId(id)
  }

  const activeTab = tabs[activeTabId];

  return (
    <>
      <Box>
        {Object.values(tabs).map((tab) => {
          const isActiveTab = tab.id === activeTabId;

          return <Button
            key={tab.id} 
            onClick={() => onSelectTab(tab.id)} 
            variant={isActiveTab ? 'contained' : 'text'}
            >
            {tab.title}
          </Button>
        })}
      </Box>
      <Box key={activeTabId} sx={{marginTop: 2}}>
        {activeTab?.content}
      </Box>
    </>
  )
}