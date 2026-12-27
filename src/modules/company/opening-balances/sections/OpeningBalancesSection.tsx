"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatBdt } from "@/lib/formatNumber";
import { countDrafts, getDueTotal, getGoodsValue } from "../opening-balances-form";
import type { TOpeningData, TOpeningDue, TOpeningGoods } from "../opening-balances.types";
import { ConfirmOpeningDialog } from "./ConfirmOpeningDialog";
import { DueFormDialog } from "./DueFormDialog";
import { DueTable } from "./DueTable";
import { GoodsFormDialog } from "./GoodsFormDialog";
import { GoodsTable } from "./GoodsTable";

type TList = "goods" | "shops" | "suppliers";
export function OpeningBalancesSection({ data }: { data: TOpeningData }) {
  const [goods, setGoods] = useState<TOpeningGoods[]>([]);
  const [shopDues, setShopDues] = useState<TOpeningDue[]>([]);
  const [supplierDues, setSupplierDues] = useState<TOpeningDue[]>([]);
  const [adding, setAdding] = useState<TList | null>(null);
  const [confirming, setConfirming] = useState(false);
  const draftCount = countDrafts([...goods, ...shopDues, ...supplierDues]);
  const shops = data.shops.filter((party) => !shopDues.some((due) => due.partyId === party.id));
  const suppliers = data.suppliers.filter(
    (party) => !supplierDues.some((due) => due.partyId === party.id),
  );
  const isShops = adding === "shops";
  const saveAll = () => {
    setGoods((current) => current.map((item) => ({ ...item, state: "opening" })));
    setShopDues((current) => current.map((item) => ({ ...item, state: "opening" })));
    setSupplierDues((current) => current.map((item) => ({ ...item, state: "opening" })));
  };
  const lists = [
    { key: "goods", title: "Goods", total: getGoodsValue(goods, data.today), count: goods.length },
    { key: "shops", title: "Shops owe us", total: getDueTotal(shopDues), count: shopDues.length },
    {
      key: "suppliers",
      title: "We owe suppliers",
      total: getDueTotal(supplierDues),
      count: supplierDues.length,
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Opening stock and dues"
        description="What you already had before you started here."
        actions={
          <BaseButton disabled={!draftCount} onClick={() => setConfirming(true)}>
            Save as Opening{draftCount ? ` (${draftCount})` : ""}
          </BaseButton>
        }
      />
      <Panel className="overflow-hidden bg-primary text-on-primary">
        <dl className="grid gap-4 p-5 sm:grid-cols-3">
          {lists.map((list) => (
            <div key={list.key}>
              <dt className="text-title-sm">{list.title}</dt>
              <dd className="text-display-lg">{formatBdt(list.total)}</dd>
              <p className="text-body-sm">{list.count} entries</p>
            </div>
          ))}
        </dl>
        <div className="road h-4" />
      </Panel>
      <Panel className="p-4">
        <p className="text-body-sm text-muted">
          Demo only: entries stay in this page and do not change warehouse stock or balances.
        </p>
      </Panel>
      <Panel className="overflow-hidden">
        <div className="flex justify-between gap-3 p-4">
          <h2 className="text-title-md">Goods</h2>
          <BaseButton variant="secondary" size="sm" onClick={() => setAdding("goods")}>
            Add goods
          </BaseButton>
        </div>
        <GoodsTable
          goods={goods}
          today={data.today}
          onRemove={(id) => setGoods((current) => current.filter((item) => item.id !== id))}
        />
      </Panel>
      <Panel className="overflow-hidden">
        <div className="flex justify-between gap-3 p-4">
          <h2 className="text-title-md">Shops owe us</h2>
          <BaseButton
            variant="secondary"
            size="sm"
            disabled={!shops.length}
            onClick={() => setAdding("shops")}
          >
            Add shop
          </BaseButton>
        </div>
        <DueTable
          dues={shopDues}
          partyLabel="shop"
          onRemove={(id) => setShopDues((current) => current.filter((item) => item.id !== id))}
        />
      </Panel>
      <Panel className="overflow-hidden">
        <div className="flex justify-between gap-3 p-4">
          <h2 className="text-title-md">We owe suppliers</h2>
          <BaseButton
            variant="secondary"
            size="sm"
            disabled={!suppliers.length}
            onClick={() => setAdding("suppliers")}
          >
            Add supplier
          </BaseButton>
        </div>
        <DueTable
          dues={supplierDues}
          partyLabel="supplier"
          onRemove={(id) => setSupplierDues((current) => current.filter((item) => item.id !== id))}
        />
      </Panel>
      <GoodsFormDialog
        open={adding === "goods"}
        data={data}
        goods={goods}
        onSave={(item) => {
          setGoods((current) => [...current, item]);
          setAdding(null);
        }}
        onClose={() => setAdding(null)}
      />
      <DueFormDialog
        open={adding === "shops" || adding === "suppliers"}
        partyLabel={isShops ? "shop" : "supplier"}
        parties={isShops ? shops : suppliers}
        onSave={(due) => {
          const setDues = isShops ? setShopDues : setSupplierDues;
          setDues((current) => [...current, due]);
          setAdding(null);
        }}
        onClose={() => setAdding(null)}
      />
      <ConfirmOpeningDialog
        open={confirming}
        count={draftCount}
        onConfirm={saveAll}
        onClose={() => setConfirming(false)}
      />
    </div>
  );
}
