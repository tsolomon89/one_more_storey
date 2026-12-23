'use client';

import React, { useId, useMemo } from 'react';
import type { SvgAssetDef } from '@/artwork/types';

/**
 * Replaces every `{{id}}` token in an SVG asset body with a unique, SVG-safe
 * per-instance prefix so gradients, clipPaths, patterns, and masks NEVER collide
 * when multiple copies of the same asset are rendered simultaneously on screen.
 */
export function resolveSvgAssetBody(body: string, instancePrefix: string): string {
  return body.replaceAll('{{id}}', instancePrefix);
}

/** Sanitises React's useId() output into a clean XML/CSS-safe SVG ID prefix. */
export function makeSvgInstancePrefix(assetId: string, rawReactId: string): string {
  const cleanReactId = rawReactId.replace(/[^a-zA-Z0-9_-]/g, '');
  const cleanAssetId = assetId.replace(/[^a-zA-Z0-9_-]/g, '');
  return `oms-${cleanAssetId}-${cleanReactId}`;
}

export interface SvgAssetViewProps {
  asset: SvgAssetDef;
  className?: string;
  style?: React.CSSProperties;
  width?: number | string;
  height?: number | string;
  /** Use the tighter thumbnailViewBox when available (e.g. shop cards). */
  thumbnail?: boolean;
  /** Override preserveAspectRatio (defaults to "xMidYMid meet"). */
  preserveAspectRatio?: string;
  /** Set true when purely decorative inside an already-labelled control. */
  decorative?: boolean;
  /** Explicit accessible label override. */
  ariaLabel?: string;
}

export function SvgAssetView({
  asset,
  className,
  style,
  width,
  height,
  thumbnail = false,
  preserveAspectRatio = 'xMidYMid meet',
  decorative = false,
  ariaLabel,
}: SvgAssetViewProps) {
  const reactId = useId();
  const resolvedBody = useMemo(() => {
    const prefix = makeSvgInstancePrefix(asset.id, reactId);
    return resolveSvgAssetBody(asset.body, prefix);
  }, [asset.id, asset.body, reactId]);

  const viewBox = thumbnail && asset.thumbnailViewBox ? asset.thumbnailViewBox : asset.viewBox;
  const label = ariaLabel ?? asset.ariaLabel ?? asset.name;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={width}
      height={height}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      style={{ display: 'block', ...style }}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: resolvedBody }}
    />
  );
}

export interface NestedSvgAssetLayerProps {
  asset: SvgAssetDef;
  x: number;
  y: number;
  width: number;
  height: number;
  preserveAspectRatio?: string;
  instanceSalt?: string;
}

/**
 * Renders an SvgAssetDef as a nested `<svg>` layer inside a composite scene
 * (e.g. `RoomScene` or `HouseCutaway`), preserving deterministic unique IDs.
 */
export function NestedSvgAssetLayer({
  asset,
  x,
  y,
  width,
  height,
  preserveAspectRatio = 'xMidYMid meet',
  instanceSalt = '',
}: NestedSvgAssetLayerProps) {
  const reactId = useId();
  const resolvedBody = useMemo(() => {
    const prefix = makeSvgInstancePrefix(`${asset.id}${instanceSalt ? `-${instanceSalt}` : ''}`, reactId);
    return resolveSvgAssetBody(asset.body, prefix);
  }, [asset.id, asset.body, instanceSalt, reactId]);

  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox={asset.viewBox}
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: resolvedBody }}
    />
  );
}
