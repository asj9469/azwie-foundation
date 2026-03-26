'use client'

import AdminHeader from './AdminHeader'
import DataTable from './DataTable'
import SortableList from './SortableList'
import ConfirmDialog from './ConfirmDialog'

/**
 * Shared wrapper for CRUD admin pages.
 *
 * @param {Object} props
 * @param {string}   props.title        – page title shown in AdminHeader
 * @param {string}   props.noun         – singular noun for buttons (e.g. "Grant")
 * @param {Object}   props.crud         – return value of useSectionCrud()
 * @param {Array}    props.columns      – DataTable column config
 * @param {Function} props.formFields   – render prop: (form, setField) => JSX for form fields
 * @param {Function} [props.buildPayload] – optional: (form) => clean payload for save. If omitted, uses raw form.
 * @param {boolean}  [props.sortable]   – whether DataTable is sortable (default true)
 * @param {React.ReactNode} [props.tabBar] – optional tab bar JSX to render above the add button
 */
export default function CrudPage({
  title,
  noun,
  crud,
  columns,
  formFields,
  buildPayload,
  sortable = true,
  tabBar,
  onReorder,
}) {
  const {
    items,
    loading,
    message,
    form,
    editingId,
    confirmDelete,
    setField,
    startAdd,
    startEdit,
    cancelForm,
    handleSave,
    handleDeleteClick,
    handleDeleteConfirm,
  } = crud

  async function onSubmit(e) {
    e?.preventDefault()
    const payload = buildPayload ? buildPayload(form) : undefined
    await handleSave(payload)
  }

  return (
    <div>
      <AdminHeader title={title} />

      <div className="p-6">
        {/* Message banner */}
        {message && (
          <div
            className={`mb-4 rounded-md px-4 py-3 text-sm font-medium ${
              message.type === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Tab bar (for tabbed pages) */}
        {tabBar}

        {/* Add / Cancel toggle button */}
        <div className="mb-4">
          <button
            onClick={() => {
              if (form) {
                cancelForm()
              } else {
                startAdd()
              }
            }}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              form
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                : 'bg-[#2D5016] text-white hover:bg-[#3d6b1e]'
            }`}
          >
            {form ? (editingId ? 'Cancel Editing' : 'Cancel') : `+ Add ${noun}`}
          </button>
        </div>

        {/* Form */}
        {form && (
          <form
            onSubmit={onSubmit}
            className="mb-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {editingId ? `Edit ${noun}` : `Add New ${noun}`}
            </h2>

            {formFields(form, setField)}

            <div className="mt-2 flex gap-3">
              <button
                type="submit"
                className="rounded-md bg-[#2D5016] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3d6b1e]"
              >
                {editingId ? `Update ${noun}` : `Add ${noun}`}
              </button>
              <button
                type="button"
                onClick={cancelForm}
                className="rounded-md border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Table / Sortable List */}
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : onReorder ? (
          <SortableList
            items={items}
            onReorder={onReorder}
            renderItem={(item) => (
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-1 items-center gap-4 min-w-0">
                  {columns.map((col) => (
                    <span key={col.key} className="text-sm text-gray-700 truncate">
                      {col.render ? col.render(item[col.key], item) : item[col.key]}
                    </span>
                  ))}
                </div>
                <div className="inline-flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => startEdit(item)}
                    className="rounded bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(item)}
                    className="rounded bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          />
        ) : (
          <DataTable
            columns={columns}
            data={items}
            onEdit={startEdit}
            onDelete={handleDeleteClick}
            sortable={sortable}
          />
        )}
      </div>

      {/* Confirm delete dialog */}
      <ConfirmDialog
        open={!!confirmDelete}
        title={`Delete ${noun}`}
        message={`Are you sure you want to delete this ${noun.toLowerCase()}? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => handleDeleteClick(null)}
      />
    </div>
  )
}
