import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header 
      lastUpdated={new Date()} 
      isRefreshing={false} 
      onRefresh={() => console.log("Refresh clicked")} 
    />
  );
}
