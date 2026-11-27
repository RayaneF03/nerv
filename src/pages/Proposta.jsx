import React from 'react';
import PageHeader from '@/components/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ResumoExecutivo from '@/components/proposta/ResumoExecutivo';
import PulseiraTecnica from '@/components/proposta/PulseiraTecnica';
import ArquiteturaTecnica from '@/components/proposta/ArquiteturaTecnica';
import FluxoEmergencia from '@/components/proposta/FluxoEmergencia';
import TelasPlataforma from '@/components/proposta/TelasPlataforma';
import PlanoTestes from '@/components/proposta/PlanoTestes';
import EstrategiaMercado from '@/components/proposta/EstrategiaMercado';
import PrototipoVisual from '@/components/proposta/PrototipoVisual';
import RoteiroPitch from '@/components/proposta/RoteiroPitch';
import PlanoDesenvolvimento from '@/components/proposta/PlanoDesenvolvimento';

export default function Proposta() {
  return (
    <>
      <PageHeader
        title="Proposta NERV"
        subtitle="Documento técnico e de negócio do projeto: pulseira inteligente, arquitetura, fluxo de emergência, validação, mercado, protótipo visual e pitch."
      />
      <Tabs defaultValue="resumo">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-transparent p-0">
          <TabsTrigger value="resumo" className="data-[state=active]:bg-card">1. Resumo</TabsTrigger>
          <TabsTrigger value="pulseira" className="data-[state=active]:bg-card">2. Pulseira</TabsTrigger>
          <TabsTrigger value="arquitetura" className="data-[state=active]:bg-card">3. Arquitetura</TabsTrigger>
          <TabsTrigger value="fluxo" className="data-[state=active]:bg-card">4. Fluxo de emergência</TabsTrigger>
          <TabsTrigger value="telas" className="data-[state=active]:bg-card">5. Plataforma</TabsTrigger>
          <TabsTrigger value="testes" className="data-[state=active]:bg-card">6. Testes & validação</TabsTrigger>
          <TabsTrigger value="mercado" className="data-[state=active]:bg-card">7. Mercado</TabsTrigger>
          <TabsTrigger value="visual" className="data-[state=active]:bg-card">8. Protótipo visual</TabsTrigger>
          <TabsTrigger value="pitch" className="data-[state=active]:bg-card">9. Pitch</TabsTrigger>
          <TabsTrigger value="plano" className="data-[state=active]:bg-card">10. Plano</TabsTrigger>
        </TabsList>

        <TabsContent value="resumo" className="mt-4"><ResumoExecutivo /></TabsContent>
        <TabsContent value="pulseira" className="mt-4"><PulseiraTecnica /></TabsContent>
        <TabsContent value="arquitetura" className="mt-4"><ArquiteturaTecnica /></TabsContent>
        <TabsContent value="fluxo" className="mt-4"><FluxoEmergencia /></TabsContent>
        <TabsContent value="telas" className="mt-4"><TelasPlataforma /></TabsContent>
        <TabsContent value="testes" className="mt-4"><PlanoTestes /></TabsContent>
        <TabsContent value="mercado" className="mt-4"><EstrategiaMercado /></TabsContent>
        <TabsContent value="visual" className="mt-4"><PrototipoVisual /></TabsContent>
        <TabsContent value="pitch" className="mt-4"><RoteiroPitch /></TabsContent>
        <TabsContent value="plano" className="mt-4"><PlanoDesenvolvimento /></TabsContent>
      </Tabs>
    </>
  );
}