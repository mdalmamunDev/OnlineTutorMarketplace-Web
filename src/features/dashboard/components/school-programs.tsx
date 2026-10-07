"use client";

import { useState, type ReactNode } from "react";
import { FiPlus } from "react-icons/fi";
import { Button, FormField, Modal, TextInput } from "@/components/ui";
import { SCHOOL_PROGRAMS, type SchoolProgram } from "../data/school-programs";

/**
 * Programs list, implemented from
 * `docs/design/school-dashboard/programs.svg`.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters; additions and edits stay in local state until the programs API
 * exists, matching how tutor services behave today.
 */
export function SchoolPrograms(): ReactNode {
  const [programs, setPrograms] = useState<readonly SchoolProgram[]>(SCHOOL_PROGRAMS);

  const [openModal, setOpenModal] = useState(false);

  function handleAdd(): void {
    setOpenModal(true);
  }

  function handleClose(): void {
    setOpenModal(false);
  }

  return (
    <section aria-labelledby="school-programs-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 id="school-programs-title" className="font-display text-5xl font-bold tracking-tight text-ink">
          Programs
        </h1>

        <Button onClick={handleAdd} className="h-[2.6875rem] shrink-0 px-7 text-[0.9375rem]">
          <FiPlus className="size-4" aria-hidden="true" />
          Add Program
        </Button>
      </div>

      <ul className="mt-8 space-y-5">
        {programs.map((program) => (
          <ProgramRow key={program.id} program={program} />
        ))}
      </ul>


      <Modal
        open={openModal}
        onClose={handleClose}
        title="Add Program"
        className="max-w-[32.4375rem]"
      >
        <form className="grid gap-[1.125rem]" onSubmit={handleClose}>
          <FormField id='modalTitle' label="Title">
            <TextInput
              id='modalTitle'
              name="title"
              autoComplete="cc-name"
              placeholder="Enter the title of the program here"
            />
          </FormField>

          <FormField id='modalDescription' label="Description">
            <TextInput
              id='modalDescription'
              name="description"
              autoComplete="cc-description"
              placeholder="Enter description of the Program"
            />
          </FormField>


          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button variant="secondary" className="w-full" onClick={handleClose}>
              Cancel
            </Button>

            <Button type="submit" className="w-full">
              Save Card
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}

function ProgramRow({ program }: { program: SchoolProgram }): ReactNode {
  return (
    <li className="flex min-h-[5.625rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5">
      <div className="min-w-0">
        <h2 className="truncate text-base font-semibold text-ink">{program.title}</h2>
        <p className="mt-1.5 text-sm text-muted">
          {program.description} · {program.students} {program.students === 1 ? "student" : "students"}
        </p>
      </div>

      {/*
        The program builder is not built yet, so this control has no handler -
        it exists to match the design and to host that flow later.
      */}
      <Button variant="secondary">
        Edit
      </Button>
    </li>
  );
}
