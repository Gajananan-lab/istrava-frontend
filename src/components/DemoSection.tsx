import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Ban,
  Bug,
  CheckCircle2,
  ClipboardList,
  PlayCircle,
  Plus,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';

type DemoTab = 'execution' | 'cases' | 'defects';
type ExecutionStatus = 'Passed' | 'Failed' | 'Blocked' | 'Pending';
type DefectSeverity = 'Critical' | 'High' | 'Medium';
type DefectStatus = 'Open' | 'In Review' | 'Verified';

interface DemoExecutionCase {
  id: string;
  title: string;
  suite: string;
  status: ExecutionStatus;
}

interface DemoTestCase {
  id: string;
  title: string;
  suite: string;
  priority: 'High' | 'Medium' | 'Low';
}

interface DemoDefect {
  id: string;
  title: string;
  severity: DefectSeverity;
  status: DefectStatus;
  linkedCase: string;
}

const INITIAL_EXECUTIONS: DemoExecutionCase[] = [
  {
    id: 'TC-101',
    title: 'Verify workspace invitation link expiration',
    suite: 'Authentication',
    status: 'Passed',
  },
  {
    id: 'TC-102',
    title: 'Validate test suite batch status transition',
    suite: 'Suite Engine',
    status: 'Passed',
  },
  {
    id: 'TC-103',
    title: 'Check CSV export UTF-8 character preservation',
    suite: 'Reporting',
    status: 'Failed',
  },
  {
    id: 'TC-104',
    title: 'Verify role-based test execution permission guard',
    suite: 'Access Control',
    status: 'Blocked',
  },
];

const INITIAL_CASES: DemoTestCase[] = [
  {
    id: 'TC-201',
    title: 'Create testing project with assigned QA lead',
    suite: 'Project Setup',
    priority: 'High',
  },
  {
    id: 'TC-202',
    title: 'Link newly logged defect to failed execution step',
    suite: 'Defect Workflow',
    priority: 'High',
  },
  {
    id: 'TC-203',
    title: 'Filter release suite summary by completion state',
    suite: 'QA Analytics',
    priority: 'Medium',
  },
];

const INITIAL_DEFECTS: DemoDefect[] = [
  {
    id: 'BUG-41',
    title: 'Exported CSV drops accented characters in test notes',
    severity: 'High',
    status: 'Open',
    linkedCase: 'TC-103',
  },
  {
    id: 'BUG-42',
    title: 'Session timeout modal blocks active execution save',
    severity: 'Critical',
    status: 'In Review',
    linkedCase: 'TC-104',
  },
  {
    id: 'BUG-43',
    title: 'Suite filter count lags after removing archived case',
    severity: 'Medium',
    status: 'Verified',
    linkedCase: 'TC-203',
  },
];

const DEMO_MODULES: {
  id: DemoTab;
  title: string;
  icon: typeof PlayCircle;
}[] = [
  {
    id: 'execution',
    title: 'Execution Runner',
    icon: PlayCircle,
  },
  {
    id: 'cases',
    title: 'Test Case Builder',
    icon: ClipboardList,
  },
  {
    id: 'defects',
    title: 'Defect Triage',
    icon: Bug,
  },
];

export const DemoSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DemoTab>('execution');

  const [executions, setExecutions] =
    useState<DemoExecutionCase[]>(INITIAL_EXECUTIONS);

  const [testCases, setTestCases] = useState<DemoTestCase[]>(INITIAL_CASES);
  const [newCaseTitle, setNewCaseTitle] = useState('');
  const [newCaseSuite, setNewCaseSuite] = useState('Authentication');
  const [newCasePriority, setNewCasePriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [caseError, setCaseError] = useState('');

  const [defects, setDefects] = useState<DemoDefect[]>(INITIAL_DEFECTS);
  const [severityFilter, setSeverityFilter] = useState<'All' | DefectSeverity>('All');

  const executionStats = useMemo(() => {
    const total = executions.length;
    const passed = executions.filter((item) => item.status === 'Passed').length;
    const failed = executions.filter((item) => item.status === 'Failed').length;
    const blocked = executions.filter((item) => item.status === 'Blocked').length;
    const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;
    return { total, passed, failed, blocked, passRate };
  }, [executions]);

  const filteredDefects = useMemo(() => {
    if (severityFilter === 'All') return defects;
    return defects.filter((item) => item.severity === severityFilter);
  }, [defects, severityFilter]);

  const handleSetExecutionStatus = (id: string, status: ExecutionStatus) => {
    setExecutions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleResetExecutions = () => {
    setExecutions(INITIAL_EXECUTIONS);
  };

  const handleAddCase = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCaseTitle.trim();
    if (!trimmed) {
      setCaseError('Enter a short test case title to add it to the suite.');
      return;
    }
    const nextNum = 201 + testCases.length + Math.floor(Math.random() * 10);
    const created: DemoTestCase = {
      id: `TC-${nextNum}`,
      title: trimmed,
      suite: newCaseSuite,
      priority: newCasePriority,
    };
    setTestCases((prev) => [created, ...prev]);
    setNewCaseTitle('');
    setCaseError('');
  };

  const handleRemoveCase = (id: string) => {
    setTestCases((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAdvanceDefectStatus = (id: string) => {
    const nextStatusMap: Record<DefectStatus, DefectStatus> = {
      Open: 'In Review',
      'In Review': 'Verified',
      Verified: 'Open',
    };
    setDefects((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatusMap[item.status] } : item
      )
    );
  };

  const handleLogDefectFromExecution = (exec: DemoExecutionCase) => {
    const exists = defects.some((d) => d.linkedCase === exec.id);
    if (!exists) {
      const nextDefect: DemoDefect = {
        id: `BUG-${41 + defects.length}`,
        title: `Investigate failure in: ${exec.title}`,
        severity: 'High',
        status: 'Open',
        linkedCase: exec.id,
      };
      setDefects((prev) => [nextDefect, ...prev]);
    }
    setSeverityFilter('All');
    setActiveTab('defects');
  };

  return (
    <section id="demo" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Interactive Walkthrough
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Experience QA in Action
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Interact directly with execution tracking, test case structuring, and live defect triage.
          </p>
        </div>

        {/* Interactive Workspace Card */}
        <div className="mx-auto max-w-5xl rounded-2xl sm:rounded-3xl bg-white border border-[#E5E7EB] shadow-[0_12px_40px_rgb(0,0,0,0.04)] overflow-hidden">
          
          {/* Top Tab Bar: Evenly spaced grid on all screens */}
          <div className="grid grid-cols-3 border-b border-[#E5E7EB] bg-[#F8FAFF]">
            {DEMO_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeTab === mod.id;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveTab(mod.id)}
                  className={`flex items-center justify-center gap-2 sm:gap-3 py-3.5 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-display font-medium transition-all duration-150 cursor-pointer text-center border-b-2 ${
                    isActive
                      ? 'border-[#233876] bg-white text-[#233876] shadow-xs'
                      : 'border-transparent text-[#5D6A85] hover:text-[#121E38] hover:bg-white/60'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${
                      isActive ? 'text-[#F5A623]' : 'text-[#5D6A85]'
                    }`}
                  />
                  <span className="truncate">{mod.title}</span>
                </button>
              );
            })}
          </div>

          {/* Tab 1: Execution Runner */}
          {activeTab === 'execution' && (
            <motion.div
              key="execution"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-6 md:p-8"
            >
              {/* Header metrics card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FAFF] border border-[#E5E7EB]">
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <div>
                    <span className="text-xs font-medium text-[#5D6A85] uppercase tracking-wider block">
                      Pass Rate
                    </span>
                    <div className="font-display text-2xl sm:text-3xl font-medium text-[#121E38]">
                      {executionStats.passRate}%
                    </div>
                  </div>
                  <div className="hidden sm:block h-9 w-px bg-[#E5E7EB]" />
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-medium">
                    <span className="flex items-center gap-1.5 text-[#233876]">
                      <span className="h-2 w-2 rounded-full bg-[#233876]" />
                      {executionStats.passed} Passed
                    </span>
                    <span className="flex items-center gap-1.5 text-[#F5A623]">
                      <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
                      {executionStats.failed} Failed
                    </span>
                    <span className="flex items-center gap-1.5 text-[#5D6A85]">
                      <span className="h-2 w-2 rounded-full bg-[#94A3B8]" />
                      {executionStats.blocked} Blocked
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetExecutions}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl border border-[#E5E7EB] bg-white text-xs font-medium text-[#121E38] hover:border-[#233876] hover:text-[#233876] transition-colors cursor-pointer shadow-2xs shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Run
                </button>
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-2 sm:h-2.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <div className="flex h-full w-full">
                  <div
                    style={{
                      width: `${(executionStats.passed / executionStats.total) * 100}%`,
                    }}
                    className="bg-[#233876] transition-all duration-300"
                  />
                  <div
                    style={{
                      width: `${(executionStats.failed / executionStats.total) * 100}%`,
                    }}
                    className="bg-[#F5A623] transition-all duration-300"
                  />
                  <div
                    style={{
                      width: `${(executionStats.blocked / executionStats.total) * 100}%`,
                    }}
                    className="bg-[#94A3B8] transition-all duration-300"
                  />
                </div>
              </div>

              {/* Executions list */}
              <div className="mt-5 sm:mt-6 divide-y divide-[#E5E7EB] rounded-xl sm:rounded-2xl border border-[#E5E7EB] overflow-hidden">
                {executions.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 transition-colors hover:bg-[#F8FAFF]/70"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#5D6A85]">
                        <span className="font-semibold text-[#233876]">{item.id}</span>
                        <span>•</span>
                        <span>{item.suite}</span>
                      </div>
                      <p className="mt-1 font-display font-medium text-sm sm:text-base text-[#121E38] leading-snug">
                        {item.title}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0 pt-1 md:pt-0">
                      <button
                        type="button"
                        onClick={() => handleSetExecutionStatus(item.id, 'Passed')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                          item.status === 'Passed'
                            ? 'bg-[#233876] text-white shadow-2xs'
                            : 'border border-[#E5E7EB] bg-white text-[#5D6A85] hover:border-[#233876] hover:text-[#233876]'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Pass
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSetExecutionStatus(item.id, 'Failed')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                          item.status === 'Failed'
                            ? 'bg-[#F5A623] text-white shadow-2xs'
                            : 'border border-[#E5E7EB] bg-white text-[#5D6A85] hover:border-[#F5A623] hover:text-[#F5A623]'
                        }`}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Fail
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSetExecutionStatus(item.id, 'Blocked')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                          item.status === 'Blocked'
                            ? 'bg-[#121E38] text-white shadow-2xs'
                            : 'border border-[#E5E7EB] bg-white text-[#5D6A85] hover:border-[#121E38] hover:text-[#121E38]'
                        }`}
                      >
                        <Ban className="h-3.5 w-3.5" />
                        Block
                      </button>

                      {item.status === 'Failed' && (
                        <button
                          type="button"
                          onClick={() => handleLogDefectFromExecution(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium bg-[#FFF6E7] text-[#F5A623] border border-[#F5A623]/30 hover:bg-[#F5A623] hover:text-white transition-colors cursor-pointer"
                        >
                          <Bug className="h-3.5 w-3.5" />
                          Log Defect
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tab 2: Test Case Builder */}
          {activeTab === 'cases' && (
            <motion.div
              key="cases"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-6 md:p-8"
            >
              {/* Form to add test case */}
              <form
                onSubmit={handleAddCase}
                className="rounded-xl sm:rounded-2xl border border-[#E5E7EB] bg-[#F8FAFF] p-4 sm:p-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3">
                  <div className="sm:col-span-2 md:col-span-6">
                    <input
                      type="text"
                      value={newCaseTitle}
                      onChange={(e) => {
                        setNewCaseTitle(e.target.value);
                        if (caseError) setCaseError('');
                      }}
                      placeholder="Add structured test case title..."
                      className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#121E38] placeholder:text-[#94A3B8] focus:border-[#233876] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-1 md:col-span-3">
                    <select
                      value={newCaseSuite}
                      onChange={(e) => setNewCaseSuite(e.target.value)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#121E38] focus:border-[#233876] focus:outline-none"
                    >
                      <option value="Authentication">Authentication</option>
                      <option value="Project Setup">Project Setup</option>
                      <option value="Defect Workflow">Defect Workflow</option>
                      <option value="QA Analytics">QA Analytics</option>
                    </select>
                  </div>
                  <div className="sm:col-span-1 md:col-span-3 flex gap-2">
                    <select
                      value={newCasePriority}
                      onChange={(e) =>
                        setNewCasePriority(e.target.value as 'High' | 'Medium' | 'Low')
                      }
                      className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#121E38] focus:border-[#233876] focus:outline-none"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#233876] px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#192750] whitespace-nowrap shrink-0 shadow-2xs"
                    >
                      <Plus className="h-4 w-4" />
                      Add
                    </button>
                  </div>
                </div>
                {caseError && (
                  <p className="mt-2 text-xs font-medium text-[#F5A623]">{caseError}</p>
                )}
              </form>

              {/* Test Cases List */}
              <div className="mt-5 sm:mt-6 divide-y divide-[#E5E7EB] rounded-xl sm:rounded-2xl border border-[#E5E7EB] overflow-hidden">
                {testCases.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#5D6A85]">
                    No test cases in list. Add one above.
                  </div>
                ) : (
                  testCases.map((tc) => (
                    <div
                      key={tc.id}
                      className="flex items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 transition-colors hover:bg-[#F8FAFF]/70"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#5D6A85]">
                          <span className="font-semibold text-[#233876]">{tc.id}</span>
                          <span>•</span>
                          <span>{tc.suite}</span>
                          <span>•</span>
                          <span
                            className={
                              tc.priority === 'High'
                                ? 'text-[#F5A623] font-semibold'
                                : 'text-[#5D6A85]'
                            }
                          >
                            {tc.priority} Priority
                          </span>
                        </div>
                        <p className="mt-1 font-display font-medium text-sm sm:text-base text-[#121E38] leading-snug">
                          {tc.title}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveCase(tc.id)}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] text-[#5D6A85] hover:border-red-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* Tab 3: Defect Triage */}
          {activeTab === 'defects' && (
            <motion.div
              key="defects"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-6 md:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F8FAFF] border border-[#E5E7EB]">
                  {(['All', 'Critical', 'High', 'Medium'] as const).map((sev) => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setSeverityFilter(sev)}
                      className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                        severityFilter === sev
                          ? 'bg-[#233876] text-white shadow-2xs'
                          : 'text-[#5D6A85] hover:text-[#121E38]'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#5D6A85]">
                  Click status pill to advance resolution state.
                </p>
              </div>

              {/* Defect Items */}
              <div className="mt-5 divide-y divide-[#E5E7EB] rounded-xl sm:rounded-2xl border border-[#E5E7EB] overflow-hidden">
                {filteredDefects.map((defect) => (
                  <div
                    key={defect.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 transition-colors hover:bg-[#F8FAFF]/70"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#5D6A85]">
                        <span className="font-semibold text-[#F5A623]">{defect.id}</span>
                        <span>•</span>
                        <span>Linked to {defect.linkedCase}</span>
                        <span>•</span>
                        <span className="font-medium text-[#121E38]">
                          {defect.severity} Severity
                        </span>
                      </div>
                      <p className="mt-1 font-display font-medium text-sm sm:text-base text-[#121E38] leading-snug">
                        {defect.title}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdvanceDefectStatus(defect.id)}
                      className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-colors whitespace-nowrap self-start sm:self-auto shrink-0 ${
                        defect.status === 'Verified'
                          ? 'bg-[#233876] text-white shadow-2xs'
                          : defect.status === 'In Review'
                          ? 'bg-[#F8FAFF] text-[#233876] border border-[#233876]/30'
                          : 'bg-[#FFF6E7] text-[#F5A623] border border-[#F5A623]/30'
                      }`}
                    >
                      {defect.status} →
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
};
