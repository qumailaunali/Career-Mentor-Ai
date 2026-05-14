function parseLine(line, key, compact) {
  if (!line.trim()) return <div key={key} className={compact ? 'h-1' : 'h-2'} />;

  if (line.startsWith('### ')) {
    return <h4 key={key} className="mt-3 text-sm font-semibold text-white">{line.replace(/^###\s/, '')}</h4>;
  }

  if (line.startsWith('## ')) {
    return <h3 key={key} className="mt-4 text-base font-semibold text-white">{line.replace(/^##\s/, '')}</h3>;
  }

  if (line.startsWith('- ')) {
    return (
      <li key={key} className="ml-5 list-disc text-slate-300">
        {line.replace(/^-\s/, '')}
      </li>
    );
  }

  return (
    <p key={key} className="whitespace-pre-wrap leading-7 text-slate-300">
      {line}
    </p>
  );
}

export default function SimpleMarkdown({ text, compact = false }) {
  if (!text) {
    return <p className="text-sm text-slate-500">Waiting for content.</p>;
  }

  const lines = String(text).split('\n');
  const blocks = [];
  let listBuffer = [];

  const flushList = () => {
    if (listBuffer.length) {
      blocks.push(
        <ul key={`list-${blocks.length}`} className="space-y-2">
          {listBuffer}
        </ul>,
      );
      listBuffer = [];
    }
  };

  lines.forEach((line, index) => {
    if (line.startsWith('- ')) {
      listBuffer.push(parseLine(line, index, compact));
      return;
    }

    flushList();
    blocks.push(parseLine(line, index, compact));
  });

  flushList();

  return <div className={`space-y-2 ${compact ? 'text-xs' : 'text-sm'}`}>{blocks}</div>;
}