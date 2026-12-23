#!/usr/bin/env node
/**
 * Deterministic standalone SVG exporter for One More Storey.
 * Exports every registered production SVG from src/artwork/registry.ts directly to:
 *   - artifacts/oms/svg/<id>.svg
 *   - artifacts/oms/manifest.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tsImport } from 'tsx/esm/api';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const OUT_DIR = path.join(ROOT, 'artifacts', 'oms');
const SVG_DIR = path.join(OUT_DIR, 'svg');

const registry = await tsImport('../src/artwork/registry.ts', import.meta.url);
const sanitize = await tsImport('../src/artwork/sanitize.ts', import.meta.url);

const { REGISTERED_ASSET_RECORDS, ROOM_ART_DEFINITIONS } = registry;
const { buildStandaloneSvg } = sanitize;

const contractPath = path.join(ROOT, 'docs', 'sprints', 'One-More-Storey-Sprint', 'contracts', 'art.json');
const requiredSet = new Set();
const plateByRoomId = new Map();
if (fs.existsSync(contractPath)) {
  const contract = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
  for (const id of contract.requiredExports ?? []) {
    requiredSet.add(id);
  }
  for (const room of contract.rooms ?? []) {
    if (room.room && room.plate) {
      plateByRoomId.set(room.room, room.plate);
    }
  }
}

fs.mkdirSync(SVG_DIR, { recursive: true });

// Remove stale .svg exports no longer present in runtime registry
const currentIds = new Set(REGISTERED_ASSET_RECORDS.map((r) => r.asset.id));
for (const existing of fs.readdirSync(SVG_DIR)) {
  if (existing.endsWith('.svg')) {
    const id = existing.slice(0, -4);
    if (!currentIds.has(id)) {
      fs.unlinkSync(path.join(SVG_DIR, existing));
    }
  }
}

const manifestAssets = [];

for (const record of REGISTERED_ASSET_RECORDS) {
  const { asset, sourceFile, group, roomId } = record;
  const svgContent = buildStandaloneSvg(asset, asset.id);
  const relExport = `artifacts/oms/svg/${asset.id}.svg`;
  fs.writeFileSync(path.join(SVG_DIR, `${asset.id}.svg`), svgContent, 'utf8');

  manifestAssets.push({
    id: asset.id,
    name: asset.name,
    ariaLabel: asset.ariaLabel,
    viewBox: asset.viewBox,
    group,
    roomId,
    sourceFile,
    exportFile: relExport,
    requiredByContract: requiredSet.has(asset.id),
    sourcePlate: roomId ? (plateByRoomId.get(roomId) ?? null) : null,
  });
}

const manifest = {
  generatedAt: new Date().toISOString(),
  totalAssets: manifestAssets.length,
  requiredContractTotal: requiredSet.size,
  requiredContractExported: manifestAssets.filter((a) => a.requiredByContract).length,
  roomsRegistered: ROOM_ART_DEFINITIONS.map((r) => r.roomId),
  assets: manifestAssets,
};

fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(
  `art:export — exported ${manifest.totalAssets} standalone SVGs to artifacts/oms/svg/ (${manifest.requiredContractExported}/${manifest.requiredContractTotal} contract IDs, ${manifest.roomsRegistered.length} rooms).`,
);
